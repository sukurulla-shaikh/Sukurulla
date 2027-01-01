'use client';
import dynamic from 'next/dynamic';
import {FormEvent,useEffect,useRef,useState} from 'react';
import {me,skills,jobs,projects} from '@/config/portfolio';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
const Scene=dynamic(()=>import('@/components/Scene'),{ssr:false});
export default function Page(){
 const [cat,setCat]=useState('All'),[open,setOpen]=useState<string[]|null>(null),[sent,setSent]=useState('');
 const dlg=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(open)dlg.current?.showModal()},[open]);
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('rise');io.unobserve(e.target)}}));
  document.querySelectorAll('section:not(#Home)').forEach(el=>{el.classList.add('rise');io.observe(el)});
  let last:HTMLElement|null=null;
  const move=(e:PointerEvent)=>{const st=document.documentElement.style;st.setProperty('--x',e.clientX+'px');st.setProperty('--y',e.clientY+'px');
   if(e.pointerType!=='mouse')return;const c=(e.target as Element).closest<HTMLElement>('.glass:not(dialog)');
   if(last&&last!==c)last.style.transform='';last=c;
   if(c){const b=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-b.left)/b.width-.5)*8}deg) rotateX(${(.5-(e.clientY-b.top)/b.height)*8}deg)`}};
  addEventListener('pointermove',move);return()=>{io.disconnect();removeEventListener('pointermove',move)}},[]);
 const send=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget),v=(k:string)=>String(f.get(k)).trim();
  if(['name','email','subject','message'].some(k=>!v(k)))return setSent('Fill in all four fields.');
  location.href=`mailto:${me.email}?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(`${v('message')}\n\n${v('name')} (${v('email')})`)}`;
  setSent('Your email app should open. Press send there to deliver the message.')};
 const profileSchema={
  '@context':'https://schema.org',
  '@type':'Person',
  '@id':'/#person',
  name:me.name,
  url:'/',
  jobTitle:'Senior Software Developer',
  description:'Senior Software Developer in Navi Mumbai specializing in .NET, AI, ERP, CRM, and enterprise applications.',
  email:me.email,
  telephone:me.phone,
  address:{'@type':'PostalAddress',addressLocality:'Navi Mumbai',addressCountry:'IN'},
  sameAs:me.social.map(([,url])=>url),
  knowsAbout:['.NET development','Artificial intelligence','ERP systems','CRM platforms','Enterprise software'],
 };
 return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profileSchema).replace(/</g,'\\u003c')}}/><div aria-hidden className="spot"/><Scene/>
  <Navbar/>
  <section id="Home" className="l">
   <p className="font-medium text-slate-400">Hello, I’m</p>
   <h1 className="mt-2 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">Sukurulla<br/><span className="grad">Shaikh</span></h1>
   <p className="mt-3 text-2xl font-light text-slate-300">Senior Software Developer</p>
   <div className="mt-3 flex flex-wrap gap-2">{['.NET Core','React & Angular','AI-Powered Apps','ERP & CRM'].map(t=><span key={t} className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-cyan-400">{t}</span>)}</div>
   <p className="my-5 max-w-xl text-slate-400">7+ years of experience building scalable enterprise applications, intelligent AI solutions and secure multi-tenant systems with Microsoft technologies.</p>
   <div className="flex flex-wrap gap-3"><a className="cta" href="#Projects">View my work</a><a className="btn" href="#Contact">Hire me</a><a className="btn" href="/Sukurulla-Shaikh-Resume.pdf" download>Download resume</a></div>
   <div className="mt-4 flex gap-3">{me.social.map(([n,u])=><a key={n} className="btn" href={u} target="_blank" rel="noopener noreferrer">{n} ↗</a>)}</div>
   <a href="#About" className="mt-10 w-fit text-xs text-slate-400">Scroll to explore ↓</a>
  </section>
  <section id="About" className="r"><h2>Engineering beyond code</h2>
   <p className="max-w-3xl text-slate-400">7+ years designing and delivering enterprise ERP, CRM, logistics, AI and BI applications, from architecture through deployment and production support.</p>
   <div className="mt-6 grid gap-4 sm:grid-cols-2">{['7+ years experience','Enterprise ERP & CRM','AI-powered applications','Full-stack development','Software architecture','Technical leadership: mentoring, code review, standards'].map(t=><div className="glass" key={t}>{t}</div>)}</div></section>
  <section id="Skills" className="l"><h2>My technology stack</h2><div className="grid gap-4 md:grid-cols-2">{Object.entries(skills).map(([k,v])=><div className="glass" key={k}><h3 className="mb-2 font-bold text-cyan-400">{k}</h3><p className="text-slate-300">{v}</p></div>)}</div></section>
  <section id="Journey" className="r"><h2>My professional journey</h2><ol className="space-y-4 border-l border-violet-500 pl-6">{jobs.map(([r,c,d,t])=><li className="glass" key={d}><h3 className="font-bold">{r}</h3><p className="text-sm text-cyan-400">{c} · {d}</p><p className="mt-2 text-slate-400">{t}</p></li>)}</ol></section>
  <section id="Projects" className="l"><h2>Enterprise solutions I’ve engineered</h2>
   <div className="mb-6 flex flex-wrap gap-2">{['All',...new Set(projects.map(p=>p[1]))].map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setCat(c)} className={`btn !py-1 ${c===cat?'bg-violet-600':''}`}>{c}</button>)}</div>
   <div className="grid gap-4 sm:grid-cols-2">{projects.filter(p=>cat==='All'||p[1]===cat).map(p=><button key={p[0]} onClick={()=>setOpen(p)} className="glass text-left transition hover:border-cyan-400"><span className="mb-4 block h-20 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-600"/><b>{p[0]}</b><span className="block text-sm text-slate-400">{p[1]} · {p[2]}</span></button>)}</div>
   <dialog ref={dlg} onClose={()=>setOpen(null)} className="glass max-w-lg text-white backdrop:bg-black/70">{open&&<><h3 className="text-xl font-bold">{open[0]}</h3><p className="text-cyan-400">{open[2]}</p><p className="my-3">{open[3]}</p><p className="mb-4 text-slate-400">{open[4]}</p><form method="dialog"><button className="btn">Close</button></form></>}</dialog></section>
  <section id="Contact" className="l !max-w-2xl"><h2>Let’s build something extraordinary</h2>
   <p className="mb-6 text-slate-400">{me.email} · {me.phone} · Navi Mumbai, India</p>
   <form onSubmit={send} className="space-y-3">{['name','email','subject'].map(k=><input key={k} name={k} type={k==='email'?'email':'text'} required aria-label={k} placeholder={k[0].toUpperCase()+k.slice(1)}/>)}<textarea name="message" required rows={5} aria-label="message" placeholder="Message"/><button className="btn bg-violet-600">Open email draft</button><p role="status">{sent}</p></form></section>
 <Footer/>
 </main>}
