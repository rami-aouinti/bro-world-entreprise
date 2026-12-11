'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {navigation} from './design/navigation';
import {appearance} from './design/appearance';
import {BrandLogo} from './design/brand-visual';
import {useEffect} from 'react';
import {localeFromPath,localizedPath,navText} from './i18n';
export function LocalizedFooter(){const locale=localeFromPath(usePathname()),t=navText[locale],nav=navigation(locale);useEffect(()=>{document.documentElement.lang=locale},[locale]);return <><a className="skip-link" href="#main">{t.skip}</a><footer><div className="wrap corporate-footer"><div><Link className="brand footer-brand" href={localizedPath(locale,'/')}><span className="logo" aria-hidden="true"><BrandLogo/></span><strong>{appearance.brand}</strong></Link><p>{nav.tagline}</p></div><div><h3>{t.explore}</h3>{nav.footer.map(x=><Link key={x.target} href={localizedPath(locale,'/'+x.target+'/')}>{x.label}</Link>)}<Link href={localizedPath(locale,'/contact/')}>{locale==='de'?'Kontakt':'Contact'}</Link></div><div><h3>{t.resources}</h3>{nav.showGithub&&<a href="https://github.com/rami-aouinti">GitHub</a>}<a href="#main">{t.top} ↑</a></div></div><div className="wrap footer-bottom"><span>© {appearance.brand}</span><span>{locale==='de'?'Digitale Lösungen & Engineering':locale==='fr'?'Solutions digitales & ingénierie':'Digital solutions & engineering'}</span></div></footer></>}
