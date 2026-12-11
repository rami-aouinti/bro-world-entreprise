'use client';
import {useState} from 'react';
import Link from 'next/link';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import {CorporateSection,SectionHeading} from '../design/primitives';
import {localizedPath,type Locale} from '../i18n';
import {docsCopy} from './copy';
import guides from './guides.json';
const projects=['commerce','shopware','connect','enterprise'];
export function DocumentationLink({locale}:{locale:Locale}){return <Link className="secondary" href={localizedPath(locale,'/documentation/')}>{docsCopy[locale].link} ↗</Link>}
export function DocumentationCenter({locale}:{locale:Locale}){
 const c=docsCopy[locale],[project,setProject]=useState('all'),[query,setQuery]=useState('');
 const items=guides.filter(g=>(project==='all'||g.project===project)&&(g.title[locale]+' '+g.path).toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)));
 return <main id="main" className="docs-page"><section className="wrap section resource-intro"><Link className="bw-text-link" href={localizedPath(locale,'/resources/')}>← {c.back}</Link><p className="eyebrow">BRO WORLD / DOCUMENTATION</p><h1 className="inner-title">{c.title}</h1><p className="lead">{c.intro}</p></section><CorporateSection id="documentation-guides"><SectionHeading title={c.guide}/><div className="resource-filters"><input aria-label={c.search} placeholder={c.search} value={query} onChange={e=>setQuery(e.target.value)}/><div className="resource-topics">{['all',...projects].map(p=><button key={p} type="button" aria-pressed={p===project} onClick={()=>setProject(p)}>{p==='all'?c.all:p[0].toUpperCase()+p.slice(1)}</button>)}</div></div><div className="docs-list">{items.map(g=><article className="bw-card docs-entry" key={g.repo+g.path}><span className="engineering-icon"><MenuBookOutlined/></span><div><h3>{g.title[locale]}</h3>{g.description[locale]&&<p>{g.description[locale]}</p>}<p>{g.repo} / {g.path}</p><a className="bw-text-link" href={'https://github.com/rami-aouinti/'+g.repo+'/blob/main/'+g.path}>{c.open} ↗</a></div></article>)}</div>{!items.length&&<p role="status">{c.empty}</p>}<p className="muted">{c.notice}</p></CorporateSection><CorporateSection id="documentation-api"><SectionHeading title={c.api} description={c.apiText}/><Link className="bw-text-link" href={localizedPath(locale,'/solutions/connect/')}>Bro World Connect ↗</Link></CorporateSection></main>
}
export function ProductDocumentation({locale,product}:{locale:Locale;product:string}){const c=docsCopy[locale];const items=guides.filter(g=>g.project===product);return <CorporateSection id="product-documentation"><SectionHeading title={c.title}/>{items.length?<div className="docs-list">{items.map(g=><article className="bw-card docs-entry" key={g.path}><span className="engineering-icon"><MenuBookOutlined/></span><div><h3>{g.title[locale]}</h3>{g.description[locale]&&<p>{g.description[locale]}</p>}<a className="bw-text-link" href={'https://github.com/rami-aouinti/'+g.repo+'/blob/main/'+g.path}>{c.open} ↗</a></div></article>)}</div>:<p className="muted">{c.no}</p>}<div className="bw-actions company-actions"><DocumentationLink locale={locale}/></div></CorporateSection>}
