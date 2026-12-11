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
import CloseRounded from '@mui/icons-material/CloseRounded';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
const copy={en:{contact:'Contact',menu:'Explore our software projects and solution areas.',nav:'Main navigation',products:'Solution portfolio'},de:{contact:'Kontakt',menu:'Entdecken Sie unsere Softwareprojekte und Lösungsbereiche.',nav:'Hauptnavigation',products:'Lösungsportfolio'},fr:{contact:'Contact',menu:'Découvrez nos projets logiciels et domaines de solutions.',nav:'Navigation principale',products:'Portefeuille de solutions'}};
export function Header(){
 const {mode,toggle}=useCorporateTheme();
 const [open,setOpen]=useState(false),[mega,setMega]=useState(false);
 const root=useRef<HTMLElement>(null),trigger=useRef<HTMLButtonElement>(null),mobile=useRef<HTMLButtonElement>(null);
 const path=usePathname(),locale=localeFromPath(path),t=navText[locale],c=copy[locale],nav=navigation(locale);
 const href=(p:string)=>localizedPath(locale,p);
 const active=(target:string)=>{const p=href('/'+target+'/');return path===p||path===p.slice(0,-1)||path.startsWith(p)};
 const products=nav.products.flatMap(id=>{const i=solutions.findIndex(s=>s.id===id);return i<0?[]:[{s:solutions[i],i}]});
 function close(){setOpen(false);setMega(false)}
 useEffect(()=>{close()},[path]);
 useEffect(()=>{function escape(e:KeyboardEvent){if(e.key!=='Escape')return;if(mega){setMega(false);trigger.current?.focus()}else if(open){setOpen(false);mobile.current?.focus()}}window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[mega,open]);
 useEffect(()=>{function outside(e:PointerEvent){if(root.current&&!root.current.contains(e.target as Node))close()}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
 useEffect(()=>{const query=matchMedia('(min-width:981px)');const resize=()=>close();query.addEventListener('change',resize);return()=>query.removeEventListener('change',resize)},[]);
 return <header className="header corporate-header premium-header" ref={root}><div className="wrap nav">
 <Link className="brand" href={href('/')} onClick={close} aria-label={appearance.brand}><span className="logo" aria-hidden="true"><BrandLogo/></span><span>{appearance.brand}<small>DIGITAL SOLUTIONS</small></span></Link>
 <nav id="public-navigation" aria-label={c.nav} className={open?'links open':'links'} onBlur={e=>{if(mega&&e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget as Node))setMega(false)}}>
 {nav.header.map(item=>item.target==='solutions'&&products.length?<div className="nav-disclosure" key={item.target}><button type="button" ref={trigger} className={'nav-link'+(active(item.target)?' is-active':'')} onClick={()=>setMega(v=>!v)} aria-expanded={mega} aria-controls="solutions-menu"><span>{item.label}</span><ExpandMoreRounded className="nav-chevron" aria-hidden="true" fontSize="small"/></button>
 <div id="solutions-menu" className="mega corporate-mega" hidden={!mega}><div className="mega-intro"><p className="eyebrow">{t.ecosystem}</p><h3>{t.connected}</h3><p>{c.menu}</p><Link className="mega-all" href={href('/solutions/')} onClick={close}>{t.all}<ArrowOutwardRounded fontSize="small"/></Link></div><div className="mega-content"><p className="mega-label">{c.products}</p><div className="mega-grid">{products.map(({s,i})=><Link key={s.id} href={href('/solutions/'+s.id+'/')} aria-current={active('solutions/'+s.id)?'page':undefined} onClick={close}><ProductIcon id={s.id}/><span className="mega-product-copy"><strong>Bro World {s.name}</strong><small>{locale==='en'?s.category:productCopy[locale][i][0]}</small></span><ArrowOutwardRounded className="mega-arrow" fontSize="small"/></Link>)}</div></div></div></div>:<Link key={item.target} href={href('/'+item.target+'/')} aria-current={active(item.target)?'page':undefined} onClick={close}>{item.label}</Link>)}
 <Link href={href('/contact/')} aria-current={active('contact')?'page':undefined} onClick={close}>{c.contact}</Link></nav>
 <div className="nav-actions premium-nav-actions"><div className="language-picker" aria-label={t.language}>{locales.map(l=><Link key={l} href={localizedPath(l,path)} aria-current={l===locale?'page':undefined} hrefLang={l} onClick={close}>{l.toUpperCase()}</Link>)}</div><IconButton onClick={toggle} aria-label={mode==='dark'?'Use light theme':'Use dark theme'}>{mode==='dark'?<LightModeOutlined/>:<DarkModeOutlined/>}</IconButton><button ref={mobile} type="button" className="icon-btn menu" onClick={()=>{setOpen(v=>!v);setMega(false)}} aria-expanded={open} aria-controls="public-navigation" aria-label="Toggle navigation">{open?<CloseRounded/>:<MenuRounded/>}</button><Link className="primary nav-cta" href={href('/solutions/')} onClick={close}>{t.explore}<ArrowOutwardRounded fontSize="small"/></Link></div>
 </div></header>
}
