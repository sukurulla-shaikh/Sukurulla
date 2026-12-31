'use client';
import {useEffect,useState} from 'react';
export const links=[['Home','Home'],['About','About'],['Skills','Skills'],['Journey','Experience'],['Projects','Projects'],['Contact','Contact']];
export default function Navbar(){
 const [on,set]=useState('Home'),[menu,setMenu]=useState(false);
 useEffect(()=>{const f=()=>{let c='Home';for(const [id] of links){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.4)c=id}set(c)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 return <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111114]/85 backdrop-blur-xl">
  <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
   <a href="#Home" className="grad text-lg font-bold">Sukurulla Shaikh</a>
   <button className="btn lg:hidden" aria-expanded={menu} onClick={()=>setMenu(!menu)}>Menu</button>
   <div className={`${menu?'flex':'hidden'} order-3 w-full flex-col gap-3 pt-3 lg:order-none lg:flex lg:w-auto lg:flex-row lg:gap-7 lg:pt-0`}>
    {links.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)} aria-current={on===id?'location':undefined} className={`w-fit border-b-2 pb-0.5 text-[13px] font-medium ${on===id?'border-violet-500 text-white':'border-transparent text-slate-400'}`}>{label}</a>)}
   </div>
   <a href="#Contact" className="cta hidden lg:inline-block">Get In Touch</a>
  </nav></header>}
