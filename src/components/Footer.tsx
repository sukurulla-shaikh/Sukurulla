import {me} from '@/config/portfolio';
import {links} from './Navbar';
const H=({children}:{children:string})=><h3 className="mb-3 text-sm text-white">{children}</h3>;
export default function Footer(){return <footer className="relative z-10 border-t border-white/10 bg-[#0b0b10] text-sm text-slate-400">
 <div className="mx-auto max-w-6xl px-5">
  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 py-10">
   <div><p className="text-xl font-semibold text-white">Have a project in mind?</p><p>Let’s discuss your ERP, CRM, logistics or AI requirement.</p></div>
   <a className="cta" href={`mailto:${me.email}`}>Start a conversation</a></div>
  <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
   <div><p className="grad mb-3 text-lg font-bold">{me.name}</p><p>Senior Software Developer building enterprise applications with .NET, React, Angular, SQL Server and AI.</p><a className="btn mt-4" href="/Sukurulla-Shaikh-Resume.pdf" download>Download resume</a></div>
   <div><H>Quick links</H><ul className="space-y-1.5">{links.map(([id,l])=><li key={id}><a className="hover:text-cyan-400" href={'#'+id}>{l}</a></li>)}</ul></div>
   <div><H>Expertise</H><ul className="space-y-1.5">{['Enterprise ERP & CRM','Logistics applications','AI & LLM integration','Multi-tenant architecture','GST & E-Invoice integration','SQL Server performance'].map(t=><li key={t}>{t}</li>)}</ul></div>
   <div><H>Contact</H><ul className="space-y-1.5"><li><a className="break-all hover:text-cyan-400" href={`mailto:${me.email}`}>{me.email}</a></li><li><a className="hover:text-cyan-400" href="tel:+919324678494">{me.phone}</a></li><li>Navi Mumbai, India</li></ul>
    <div className="mt-3 flex flex-wrap gap-2">{me.social.map(([n,u])=><a key={n} className="btn" href={u} target="_blank" rel="noopener noreferrer">{n} ↗</a>)}</div>
    <div className="mt-5"><H>Education</H><p>BCA (CGPA 7.750)<br/>HSC (CGPA 7.150)</p></div><p className="mt-3">English · Hindi · Bengali · Marathi</p></div>
  </div>
  <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 py-5 text-xs"><p>© {new Date().getFullYear()} {me.name}. All rights reserved.</p><a href="#Home">Back to top ↑</a></div>
 </div></footer>}
