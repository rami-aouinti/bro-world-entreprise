'use client';
import {useState} from 'react';
import Link from 'next/link';
import {localizedPath,type Locale} from '../i18n';
import articles from './articles.json';
import {resourceCopy} from './copy';
export function ArticleCards({locale,filter=false}:{locale:Locale;filter?:boolean}){const c=resourceCopy[locale];const [category,setCategory]=useState('all'),[query,setQuery]=useState('');const items=articles.filter(a=>(category==='all'||a.category===category)&&[a[locale].title,a[locale].intro].join(' ').toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)));return <>{filter&&<div className="resource-filters"><input aria-label={c.search} placeholder={c.search} value={query} onChange={e=>setQuery(e.target.value)}/><div className="resource-topics">{(['all','architecture','integration','delivery'] as const).map(k=><button type="button" key={k} aria-pressed={category===k} onClick={()=>setCategory(k)}>{c[k]}</button>)}</div></div>}<div className="bw-grid">{items.map(a=><article className="bw-card resource-card" key={a.slug}><p className="eyebrow">{c[a.category as 'architecture'|'integration'|'delivery']}</p><h3>{a[locale].title}</h3><p>{a[locale].intro}</p><Link className="bw-text-link" href={localizedPath(locale,'/resources/'+a.slug+'/')}>{c.read} ↗</Link></article>)}</div>{!items.length&&<p role="status">{c.empty}</p>}</>}
