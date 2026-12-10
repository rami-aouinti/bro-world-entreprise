'use client';
import { useEffect,useState } from 'react';
export function Header(){
 const [dark,setDark]=useState(false);const [open,setOpen]=useState(false);
 useEffect(()=>{const stored=localStorage.getItem('bw-theme');const value=stored?stored==='dark':matchMedia('(prefers-color-scheme: dark)').matches;setDark(value);document.documentElement.dataset.theme=value?'dark':'light'},[]);
 function toggle(){const next=!dark;setDark(next);document.documentElement.dataset.theme=next?'dark':'light';localStorage.setItem('bw-theme',next?'dark':'light')}
 return <header className="header"><div className="wrap nav"><a className="brand" href="/"><span className="logo" aria-hidden="true">◈</span><span>BRO WORLD<small>DIGITAL SOLUTIONS</small></span></a><nav aria-label="Main navigation" className={open?'links open':'links'}>{[['Solutions','#solutions'],['Technology','#technology'],['About','#about']].map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav><div className="nav-actions"><button className="icon-btn" type="button" onClick={toggle} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?'☀':'☾'}</button><button type="button" className="icon-btn menu" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">☰</button><a className="primary nav-cta" href="#solutions">Explore ↗</a></div></div></header>
}
