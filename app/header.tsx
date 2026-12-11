'use client';
import {useEffect,useState,useRef} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {solutions} from './solutions/catalog';
import {localeFromPath,localizedPath,navText,productCopy,locales} from './i18n';
import {useCorporateTheme} from './design/theme';
import {navigation} from './design/navigation';
import {appearance} from './design/appearance';
import {BrandLogo} from './design/brand-visual';
import {ProductIcon} from './design/product-icon';
import IconButton from '@mui/material/IconButton';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import MenuRounded from '@mui/icons-material/MenuRounded';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
export function Header(){
 const {mode,toggle}=useCorporateTheme();
 const [open,setOpen]=useState(false),[mega,setMega]=useState(false);const root=useRef<HTMLElement>(null);
 const path=usePathname();const locale=localeFromPath(path),t=navText[locale];const href=(p:string)=>localizedPath(locale,p);const nav=navigation(locale);
 useEffect(()=>{setOpen(false);setMega(false)},[path]);
 useEffect(()=>{function escape(e:KeyboardEvent){if(e.key==='Escape'){setMega(false);setOpen(false)}}window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[]);
 useEffect(()=>{function outside(e:PointerEvent){if(root.current&&!root.current.contains(e.target as Node)){setOpen(false);setMega(false)}}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
 function close(){setOpen(false);setMega(false)}
 return <header className="header" ref={root}><div className="wrap nav"><Link className="brand" href={href("/")} onClick={close}><span className="logo" aria-hidden="true"><BrandLogo/></span><span>{appearance.brand}<small>DIGITAL SOLUTIONS</small></span></Link><nav id="public-navigation" aria-label="Main navigation" className={open?'links open':'links'}>{nav.header.map(item=>item.target==='solutions'&&nav.products.length?<button key={item.target} className="nav-link" onClick={()=>setMega(!mega)} aria-expanded={mega} aria-controls={mega?'solutions-menu':undefined}><span>{item.label}</span><ExpandMoreRounded className="nav-chevron" aria-hidden="true" fontSize="small"/></button>:<Link key={item.target} href={href('/'+item.target+'/')} aria-current={path===href('/'+item.target+'/')?'page':undefined} onClick={close}>{item.label}</Link>)}<Link href={href('/contact/')} aria-current={path===href('/contact/')?'page':undefined} onClick={close}>{locale==='fr'?'Contact':locale==='de'?'Kontakt':'Contact'}</Link>{mega&&<div id="solutions-menu" className="mega"><div className="mega-intro"><p className="eyebrow">{t.ecosystem}</p><h3>{t.connected}</h3><Link href={href("/solutions/")} onClick={close}>{t.all} ↗</Link></div><div className="mega-grid">{nav.products.map(id=>solutions.findIndex(s=>s.id===id)).filter(i=>i>=0).map(i=>solutions[i]).map(s=><Link key={s.id} href={href('/solutions/'+s.id+'/')} onClick={close}><ProductIcon id={s.id}/><strong>{s.name}</strong><small>{locale==='en'?s.category:productCopy[locale][solutions.findIndex(x=>x.id===s.id)][0]}</small></Link>)}</div></div>}</nav><div className="nav-actions"><div className="language-picker" aria-label={t.language}>{locales.map(l=><Link key={l} href={localizedPath(l,path)} aria-current={l===locale?'page':undefined} hrefLang={l} onClick={close}>{l.toUpperCase()}</Link>)}</div><IconButton onClick={toggle} aria-label={mode==='dark'?'Use light theme':'Use dark theme'}>{mode==='dark'?<LightModeOutlined/>:<DarkModeOutlined/>}</IconButton><button type="button" className="icon-btn menu" onClick={()=>{setOpen(!open);setMega(false)}} aria-expanded={open} aria-controls="public-navigation" aria-label="Toggle navigation"><MenuRounded/></button><Link className="primary nav-cta" href={href("/solutions/")} onClick={close}>{t.explore} ↗</Link></div></div></header>
}
