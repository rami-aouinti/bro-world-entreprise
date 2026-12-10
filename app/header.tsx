'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {solutions} from './solutions/catalog';
import {useCorporateTheme} from './design/theme';
import {ProductIcon} from './design/product-icon';
import IconButton from '@mui/material/IconButton';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import MenuRounded from '@mui/icons-material/MenuRounded';
export function Header(){
 const {mode,toggle}=useCorporateTheme();
 const [open,setOpen]=useState(false),[mega,setMega]=useState(false);
 const path=usePathname();
 useEffect(()=>{setOpen(false);setMega(false)},[path]);
 useEffect(()=>{function escape(e:KeyboardEvent){if(e.key==='Escape'){setMega(false);setOpen(false)}}window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[]);
 function close(){setOpen(false);setMega(false)}
 return <header className="header"><div className="wrap nav"><Link className="brand" href="/" onClick={close}><span className="logo" aria-hidden="true">◈</span><span>BRO WORLD<small>DIGITAL SOLUTIONS</small></span></Link><nav aria-label="Main navigation" className={open?'links open':'links'}><button className="nav-link" onClick={()=>setMega(!mega)} aria-expanded={mega} aria-controls="solutions-menu">Solutions <span aria-hidden="true">⌄</span></button><Link href="/technology/" onClick={close}>Technology</Link><Link href="/about/" onClick={close}>About</Link>{mega&&<div id="solutions-menu" className="mega"><div className="mega-intro"><p className="eyebrow">OUR ECOSYSTEM</p><h3>Connected digital solutions.</h3><Link href="/solutions/" onClick={close}>View all solutions ↗</Link></div><div className="mega-grid">{solutions.map(s=><Link key={s.id} href={'/solutions/'+s.id+'/'} onClick={close}><ProductIcon id={s.id}/><strong>{s.name}</strong><small>{s.category}</small></Link>)}</div></div>}</nav><div className="nav-actions"><IconButton onClick={toggle} aria-label={mode==='dark'?'Use light theme':'Use dark theme'}>{mode==='dark'?<LightModeOutlined/>:<DarkModeOutlined/>}</IconButton><button type="button" className="icon-btn menu" onClick={()=>{setOpen(!open);setMega(false)}} aria-expanded={open} aria-label="Toggle navigation"><MenuRounded/></button><Link className="primary nav-cta" href="/solutions/" onClick={close}>Explore ↗</Link></div></div></header>
}
