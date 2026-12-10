'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {appearance} from './design/appearance';
import {useEffect} from 'react';
import {localeFromPath,localizedPath,navText} from './i18n';
export function LocalizedFooter(){const locale=localeFromPath(usePathname()),t=navText[locale];useEffect(()=>{document.documentElement.lang=locale},[locale]);return <><a className="skip-link" href="#main">{t.skip}</a><footer><div className="wrap corporate-footer"><div><strong>◈ {appearance.brand}</strong><p>{t.footer}</p></div><div><h3>{t.explore}</h3>{(['solutions','technology','about','resources'] as const).map(x=><Link key={x} href={localizedPath(locale,'/'+x+'/')}>{t[x]}</Link>)}</div><div><h3>{t.resources}</h3><a href="https://github.com/rami-aouinti">GitHub</a><a href="#main">{t.top} ↑</a></div></div></footer></>}
