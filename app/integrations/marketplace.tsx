'use client';
import {useState} from 'react';
import Link from 'next/link';
import {CorporateSection,SectionHeading} from '../design/primitives';
import {localizedPath,type Locale} from '../i18n';
import {integrationCopy,integrations} from './catalog';
export function IntegrationMarketplace({locale,product}:{locale:Locale;product?:string}){
 const c=integrationCopy[locale],[category,setCategory]=useState('all'),[query,setQuery]=useState('');
 const relevant=integrations.filter(i=>!product||i.products.includes(product));if(!relevant.length)return null;
 const items=relevant.filter(i=>(category==='all'||i.category===category)&&(i.name+' '+i.description[locale]).toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)));
 return <CorporateSection id="integration-marketplace"><SectionHeading title={c.title} description={c.intro}/>{!product&&<div className="resource-filters"><input aria-label={c.search} placeholder={c.search} value={query} onChange={e=>setQuery(e.target.value)}/><div className="resource-topics">{(['all','api','events','identity','business','analytics'] as const).map(k=><button type="button" key={k} aria-pressed={category===k} onClick={()=>setCategory(k)}>{c[k]}</button>)}</div></div>}<div className="integration-directory">{items.map(i=><article className="integration-card" key={i.id}><div className="integration-heading"><span className="editorial-kicker">{c[i.category]}</span><h3>{i.name}</h3><span className="integration-status">{c[i.status]}</span></div><div className="integration-body"><p>{i.description[locale]}</p><div className="integration-products">{i.products.map(p=><Link key={p} href={localizedPath(locale,'/solutions/'+p+'/')}>Bro World {p[0].toUpperCase()+p.slice(1)}</Link>)}</div></div><a className="bw-text-link integration-source" href={i.source}>{c.source} ↗</a></article>)}</div>{!items.length&&<p role="status">{c.empty}</p>}{product&&<div className="bw-actions company-actions"><Link className="secondary" href={localizedPath(locale,'/resources/')+'#integration-marketplace'}>{c.open} ↗</Link></div>}</CorporateSection>
}
