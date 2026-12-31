'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useEffect,useRef,useState} from 'react';
import {Group,MathUtils} from 'three';
type V=[number,number,number];
// [section id, side, left arm, right arm] (arm angle in radians, 0 = down)
const poses:[string,number,number,number][]=[['Home',1,-.2,2.6],['About',-1,-.2,1.5],['Skills',1,-2.3,2.3],['Journey',-1,-.3,.3],['Projects',1,-1.5,.2],['Contact',1,-.2,2.7]];
const Mat=({c,g=0}:{c:string;g?:number})=><meshStandardMaterial color={c} emissive={c} emissiveIntensity={g} roughness={.55}/>;
const Cap=({p,r,l,c}:{p:V;r:number;l:number;c:string})=><mesh position={p}><capsuleGeometry args={[r,l,8,24]}/><Mat c={c}/></mesh>;
const Ball=({p,r,c,g}:{p:V;r:number;c:string;g?:number})=><mesh position={p}><sphereGeometry args={[r,32,32]}/><Mat c={c} g={g}/></mesh>;
const Ring=({p,r,t,c,x=0,g}:{p:V;r:number;t:number;c:string;x?:number;g?:number})=><mesh position={p} rotation={[x,0,0]}><torusGeometry args={[r,t,12,48]}/><Mat c={c} g={g}/></mesh>;
function Dev({still}:{still:boolean}){
 const root=useRef<Group>(null),head=useRef<Group>(null),eyes=useRef<Group>(null),al=useRef<Group>(null),ar=useRef<Group>(null),ll=useRef<Group>(null),lr=useRef<Group>(null),orbit=useRef<Group>(null),m=useRef({x:0,y:0});
 useEffect(()=>{const f=(e:PointerEvent)=>{m.current={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1}};addEventListener('pointermove',f);return()=>removeEventListener('pointermove',f)},[]);
 useFrame(({clock,viewport,size},d)=>{
  let pose=poses[0];for(const s of poses){const el=document.getElementById(s[0]);if(el&&el.getBoundingClientRect().top<innerHeight*.5)pose=s}
  const [id,side,l,r]=pose,small=size.width<1024,t=still?0:clock.elapsedTime,k=still?100:4,{x,y}=still?{x:0,y:0}:m.current,g=root.current!;
  const tx=small?viewport.width*.24:side*viewport.width*.34,dx=tx-g.position.x,walk=!still&&(Math.abs(dx)>.15||id==='Journey');
  const damp=(o:{[n:string]:any},n:string,v:number)=>{o[n]=MathUtils.damp(o[n],v,k,d)};
  damp(g.position,'x',tx);g.position.y=(small?-1.3:-.1)+Math.sin(t*1.6)*.04;g.scale.setScalar(small?.6:1);
  damp(g.rotation,'y',Math.abs(dx)>.5?Math.sign(dx)*1.2:-side*.3+x*.35);
  damp(head.current!.rotation,'y',x*.7);damp(head.current!.rotation,'x',y*.35);
  eyes.current!.position.set(x*.03,-y*.02,0);
  damp(al.current!.rotation,'z',l);damp(ar.current!.rotation,'z',r+(r>2.4?Math.sin(t*6)*.25:0));
  const s=walk?Math.sin(t*8)*.6:0;damp(ll.current!.rotation,'x',s);damp(lr.current!.rotation,'x',-s);
  orbit.current!.rotation.y=t*.5});
 const arm=(ref:React.RefObject<Group|null>,sx:number)=><group ref={ref} position={[sx*.55,.15,0]}><Cap p={[0,-.42,0]} r={.14} l={.6} c="#5b3fc4"/><Ball p={[0,-.9,0]} r={.13} c="#c58b68"/></group>;
 const leg=(ref:React.RefObject<Group|null>,sx:number)=><group ref={ref} position={[sx*.23,-.7,0]}><Cap p={[0,-.45,0]} r={.17} l={.6} c="#1e293b"/><Cap p={[0,-.93,.1]} r={.17} l={.1} c="#e2e8f0"/></group>;
 return <group ref={root}>
  <Cap p={[0,-.22,0]} r={.46} l={.45} c="#6d4bd8"/>
  <Ring p={[0,.4,-.05]} r={.3} t={.11} c="#5b3fc4" x={Math.PI/2}/>
  <Cap p={[0,-.45,.43]} r={.07} l={.3} c="#06B6D4"/>
  <group ref={head} position={[0,.88,0]}>
   <Ball p={[0,0,0]} r={.43} c="#c58b68"/><Ball p={[0,.13,-.08]} r={.43} c="#15111a"/>
   {[-.16,.16].map(e=><Ring key={e} p={[e,0,.43]} r={.11} t={.014} c="#06B6D4" g={.6}/>)}
   <group ref={eyes}>{[-.16,.16].map(e=><Ball key={e} p={[e,0,.42]} r={.04} c="#0b0b12"/>)}</group>
   <Cap p={[0,-.2,.38]} r={.025} l={.1} c="#7a3f36"/>
  </group>
  {arm(al,-1)}{arm(ar,1)}{leg(ll,-1)}{leg(lr,1)}
  <Ring p={[0,-1.85,0]} r={.85} t={.02} c="#06B6D4" x={Math.PI/2} g={1}/>
  <group ref={orbit}>{['#8B5CF6','#06B6D4','#8B5CF6','#06B6D4','#8B5CF6','#06B6D4'].map((c,i)=><mesh key={i} position={[Math.cos(i)*1.45,(i%3)*.7-.6,Math.sin(i)*1.45]} rotation={[i,i,0]}><octahedronGeometry args={[.11]}/><Mat c={c} g={.9}/></mesh>)}</group>
 </group>}
// Background: each shape drifts and spins with scroll; farther shapes move slower.
function World({still}:{still:boolean}){
 const g=useRef<Group>(null),dots=useRef<Group>(null);
 const [stars]=useState(()=>new Float32Array(900).map((_,i)=>(Math.random()-.5)*(i%3===2?6:18)));
 useFrame(({clock,viewport},d)=>{
  const s=still?0:scrollY/innerHeight,t=still?0:clock.elapsedTime,span=viewport.height*2.4;
  g.current!.children.forEach((o,i)=>{const depth=1+(i%3),y=(i*1.7+s*4.2/depth)%span;
   o.position.set(((i*.37)%1-.5)*viewport.width*1.7+Math.sin(t*.3+i)*.2,y-span/2,-1-depth*1.5);
   o.rotation.set(t*.12+s*1.4+i,t*.1+s+i,0)});
  dots.current!.rotation.y=MathUtils.damp(dots.current!.rotation.y,s*.25+t*.02,3,d);
  dots.current!.position.y=Math.sin(s*.8)*.6});
 return <>
  <group ref={g}>{Array.from({length:12},(_,i)=><mesh key={i}>
   {i%4===0?<icosahedronGeometry args={[.55,0]}/>:i%4===1?<torusGeometry args={[.45,.12,12,40]}/>:i%4===2?<octahedronGeometry args={[.5]}/>:<torusKnotGeometry args={[.32,.09,80,10]}/>}
   <meshBasicMaterial color={i%2?'#8B5CF6':'#06B6D4'} wireframe transparent opacity={.22}/></mesh>)}</group>
  <group ref={dots} position={[0,0,-4]}><points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars,3]}/></bufferGeometry><pointsMaterial color="#94A3B8" size={.025} transparent opacity={.6}/></points></group>
 </>}
export default function Scene(){
 const [state,set]=useState<{gl:boolean;still:boolean}>();
 useEffect(()=>set({gl:!!document.createElement('canvas').getContext('webgl2'),still:matchMedia('(prefers-reduced-motion: reduce)').matches}),[]);
 if(!state?.gl)return null;
 return <div aria-hidden className="pointer-events-none fixed inset-0 z-0"><Canvas camera={{position:[0,0,6],fov:45}} dpr={[1,1.5]}>
  <ambientLight intensity={1.1}/><directionalLight position={[2,3,4]} intensity={1.6}/><pointLight position={[-3,1,2]} color="#8B5CF6" intensity={25}/><pointLight position={[3,-1,2]} color="#06B6D4" intensity={25}/>
  <World still={state.still}/><Dev still={state.still}/></Canvas></div>}
