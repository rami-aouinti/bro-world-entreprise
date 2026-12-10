'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {solutions} from './solutions/catalog';
export function Header(){
 const [dark,setDark]=useState(false),[open,setOpen]=useState(false),[mega,setMega]=useState(false);
 const path=usePathname();
 useEffect(()=>{const stored=localStorage.getItem('bw-theme');const value=stored?stored==='dark':matchMedia('(prefers-color-scheme: dark)').matches;setDark(value);document.documentElement.dataset.theme=value?'dark':'light'},[]);
 useEffect(()=>{setOpen(false);setMega(false)},[path]);
 useEffect(()=>{function escape(e:KeyboardEvent){if(e.key==='Escape'){setMega(false);setOpen(false)}}window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[]);
 function toggle(){const next=!dark;setDark(next);document.documentElement.dataset.theme=next?'dark':'light';localStorage.setItem('bw-theme',next?'dark':'light')}
 function close(){setOpen(false);setMega(false)}
 return <header className="header"><div className="wrap nav"><Link className="brand" href="/" onClick={close}><span className="logo" aria-hidden="true">◈</span><span>BRO WORLD<small>DIGITAL SOLUTIONS</small></span></Link><nav aria-label="Main navigation" className={open?'links open':'links'}><button className="nav-link" onClick={()=>setMega(!mega)} aria-expanded={mega} aria-controls="solutions-menu">Solutions <span aria-hidden="true">⌄</span></button><Link href="/#technology" onClick={close}>Technology</Link><Link href="/#about" onClick={close}>About</Link>{mega&&<div id="solutions-menu" className="mega"><div className="mega-intro"><p className="eyebrow">OUR ECOSYSTEM</p><h3>Connected digital solutions.</h3><Link href="/solutions/" onClick={close}>View all solutions ↗</Link></div><div className="mega-grid">{solutions.map(s=><Link key={s.id} href={'/solutions/'+s.id+'/'} onClick={close}><strong>{s.name}</strong><small>{s.category}</small></Link>)}</div></div>}</nav><div className="nav-actions"><button className="icon-btn" type="button" onClick={toggle} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?'☀':'☾'}</button><button type="button" className="icon-btn menu" onClick={()=>{setOpen(!open);setMega(false)}} aria-expanded={open} aria-label="Toggle navigation">☰</button><Link className="primary nav-cta" href="/solutions/" onClick={close}>Explore ↗</Link></div></div></header>
}
