'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {navigation} from './design/navigation';
import {appearance} from './design/appearance';
import {BrandLogo} from './design/brand-visual';
import {solutions} from './solutions/catalog';
import {legalCopy} from './legal/copy';
import {useEffect} from 'react';
import {localeFromPath,localizedPath,navText} from './i18n';
export function LocalizedFooter(){const locale=localeFromPath(usePathname()),t=navText[locale],c=legalCopy[locale],nav=navigation(locale),href=(p:string)=>localizedPath(locale,p);useEffect(()=>{document.documentElement.lang=locale},[locale]);return <footer className="footer-v2 premium-footer"><div className="wrap corporate-footer"><div className="footer-identity"><Link className="brand footer-brand" href={href('/')}><span className="logo" aria-hidden="true"><BrandLogo/></span><strong>{appearance.brand}</strong></Link><p>{nav.tagline}</p>{nav.showGithub&&<a href="https://github.com/rami-aouinti">GitHub ↗</a>}</div><div className="footer-link-group"><h3>{c.products}</h3>{nav.products.map(id=>solutions.find(s=>s.id===id)).filter(s=>!!s).map(s=><Link key={s!.id} href={href('/solutions/'+s!.id+'/')}>Bro World {s!.name}</Link>)}</div><div className="footer-link-group"><h3>{t.explore}</h3>{nav.footer.map(x=><Link key={x.target} href={href('/'+x.target+'/')}>{x.label}</Link>)}{!nav.footer.some(x=>x.target==='contact')&&<Link href={href('/contact/')}>{c.contact}</Link>}</div><div className="footer-link-group"><h3>{t.resources}</h3><Link href={href('/documentation/')}>{c.docs}</Link><Link href={href('/resources/#insights')}>{c.insights}</Link></div></div><div className="wrap footer-bottom"><span>© {appearance.brand}</span><div className="footer-legal"><Link href={href('/impressum/')}>{c.imprint}</Link><Link href={href('/privacy/')}>{c.privacy}</Link><a href="#main">{c.top} ↑</a></div></div></footer>}
