'use client';
import {useState} from 'react';
import Link from 'next/link';
import {CorporateSection,SectionHeading} from '../design/primitives';
import {localizedPath,type Locale} from '../i18n';
import {repositories,changes,changelogCopy} from './changelog-data';
const origin='https://github.com/rami-aouinti/';
export function ChangelogCenter({locale,product}:{locale:Locale;product?:string}){
 const c=changelogCopy[locale],[project,setProject]=useState('all'),[type,setType]=useState('all');
 const available=repositories.filter(r=>!product||r.id===product);
 if(!available.length)return null;
 const items=changes.filter(e=>available.some(r=>r.id===e.project)&&(project==='all'||e.project===project)&&(type==='all'||e.type===type));
 return <CorporateSection id="release-changelog"><SectionHeading title={c.title} description={c.intro}/><p className="muted">{c.asOf}</p>{!product&&<div className="resource-topics changelog-filters">{[{id:'all',name:c.all},...available].map(r=><button type="button" key={r.id} aria-pressed={project===r.id} onClick={()=>setProject(r.id)}>{r.name}</button>)}</div>}<div className="resource-topics changelog-filters">{(['all','feature','fix'] as const).map(t=><button type="button" key={t} aria-pressed={type===t} onClick={()=>setType(t)}>{t==='all'?c.allTypes:c[t]}</button>)}</div><div className="changelog-list">{items.map(e=>{const r=repositories.find(r=>r.id===e.project)!;return <article className="changelog-entry" key={e.sha}><span className="changelog-mark" aria-hidden="true">{e.type==='fix'?'↻':'+'}</span><div className="changelog-main"><div className="changelog-meta"><span>{r.name}</span><span className="changelog-kind">{c[e.type]}</span><time dateTime={e.date}>{e.date.slice(0,10)}</time></div><h3>{e.title[locale]}</h3></div><a className="bw-text-link changelog-commit" href={origin+r.repo+'/commit/'+e.sha} aria-label={c.source+' '+e.sha.slice(0,7)+' — '+e.title[locale]}><span>{e.sha.slice(0,7)}</span><span aria-hidden="true">↗</span></a></article>})}</div>{!items.length&&<p role="status">{c.empty}</p>}<p className="muted">{c.noReleases}</p><div className="changelog-repositories">{available.map(r=><article key={r.id} className="changelog-repository"><h3>{r.name}</h3><a className="bw-text-link" href={origin+r.repo+'/commits/main/'}>{c.history} ↗</a><a className="bw-text-link" href={origin+r.repo+'/releases'}>{c.releases} ↗</a></article>)}</div>{product&&<div className="bw-actions company-actions"><Link className="secondary" href={localizedPath(locale,'/resources/')+'#release-changelog'}>{c.more} ↗</Link></div>}</CorporateSection>
}
