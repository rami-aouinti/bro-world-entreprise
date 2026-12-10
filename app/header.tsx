'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {solutions} from './solutions/catalog';
import {localeFromPath,localizedPath,navText,productCopy,locales} from './i18n';
import {useCorporateTheme} from './design/theme';
import {appearance} from './design/appearance';
import {brandAssets} from './design/brand';
import {ProductIcon} from './design/product-icon';
import IconButton from '@mui/material/IconButton';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import MenuRounded from '@mui/icons-material/MenuRounded';
export function Header(){
 const {mode,toggle}=useCorporateTheme();
 const [open,setOpen]=useState(false),[mega,setMega]=useState(false);
 const path=usePathname();const locale=localeFromPath(path),t=navText[locale];const href=(p:string)=>localizedPath(locale,p);
 useEffect(()=>{setOpen(false);setMega(false)},[path]);
 useEffect(()=>{function escape(e:KeyboardEvent){if(e.key==='Escape'){setMega(false);setOpen(false)}}window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[]);
 function close(){setOpen(false);setMega(false)}
 return <header className="header"><div className="wrap nav"><Link className="brand" href={href("/")} onClick={close}><span className="logo" aria-hidden="true">{brandAssets.brand?<img src={brandAssets.brand.src} alt=""/>:"◈"}</span><span>{appearance.brand}<small>DIGITAL SOLUTIONS</small></span></Link><nav aria-label="Main navigation" className={open?'links open':'links'}><button className="nav-link" onClick={()=>setMega(!mega)} aria-expanded={mega} aria-controls="solutions-menu">{t.solutions} <span aria-hidden="true">⌄</span></button><Link href={href("/technology/")} onClick={close}>{t.technology}</Link><Link href={href("/about/")} onClick={close}>{t.about}</Link><Link href={href("/resources/")} onClick={close}>{t.resources}</Link>{mega&&<div id="solutions-menu" className="mega"><div className="mega-intro"><p className="eyebrow">{t.ecosystem}</p><h3>{t.connected}</h3><Link href={href("/solutions/")} onClick={close}>{t.all} ↗</Link></div><div className="mega-grid">{solutions.map((s,i)=><Link key={s.id} href={href('/solutions/'+s.id+'/')} onClick={close}><ProductIcon id={s.id}/><strong>{s.name}</strong><small>{locale==='en'?s.category:productCopy[locale][i][0]}</small></Link>)}</div></div>}</nav><div className="nav-actions"><div className="language-picker" aria-label={t.language}>{locales.map(l=><Link key={l} href={localizedPath(l,path)} aria-current={l===locale?'page':undefined} hrefLang={l} onClick={close}>{l.toUpperCase()}</Link>)}</div><IconButton onClick={toggle} aria-label={mode==='dark'?'Use light theme':'Use dark theme'}>{mode==='dark'?<LightModeOutlined/>:<DarkModeOutlined/>}</IconButton><button type="button" className="icon-btn menu" onClick={()=>{setOpen(!open);setMega(false)}} aria-expanded={open} aria-label="Toggle navigation"><MenuRounded/></button><Link className="primary nav-cta" href={href("/solutions/")} onClick={close}>{t.explore} ↗</Link></div></div></header>
}
