'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {navigation} from './design/navigation';
import {appearance} from './design/appearance';
import {useEffect} from 'react';
import {localeFromPath,localizedPath,navText} from './i18n';
export function LocalizedFooter(){const locale=localeFromPath(usePathname()),t=navText[locale],nav=navigation(locale);useEffect(()=>{document.documentElement.lang=locale},[locale]);return <><a className="skip-link" href="#main">{t.skip}</a><footer><div className="wrap corporate-footer"><div><strong>◈ {appearance.brand}</strong><p>{nav.tagline}</p></div><div><h3>{t.explore}</h3>{nav.footer.map(x=><Link key={x.target} href={localizedPath(locale,'/'+x.target+'/')}>{x.label}</Link>)}<Link href={localizedPath(locale,'/contact/')}>{locale==='de'?'Kontakt':'Contact'}</Link></div><div><h3>{t.resources}</h3>{nav.showGithub&&<a href="https://github.com/rami-aouinti">GitHub</a>}<a href="#main">{t.top} ↑</a></div></div></footer></>}
