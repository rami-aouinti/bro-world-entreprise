import {seoMetadata} from '../../design/seo';
import type {Metadata} from 'next';
import Link from 'next/link';
import {ProductIcon} from '../../design/product-icon';
import {notFound} from 'next/navigation';
import {solutions} from '../catalog';
import {publishedContent} from '../published';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return solutions.map(s=>({slug:s.id}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const s=solutions.find(x=>x.id===slug);if(!s)return {};const content=publishedContent('en',s.id,'Bro World '+s.name,s.description);return seoMetadata('en','/solutions/'+s.id+'/',content.title,content.description)}
export default async function Detail({params}:Props){const {slug}=await params;const s=solutions.find(x=>x.id===slug);if(!s)notFound();return <main id="main" className="wrap section"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/solutions/">Solutions</Link> / {s.name}</nav><div className="detail-hero"><ProductIcon id={s.id}/><p className="eyebrow">{s.category}</p><span className="status-label">{s.status}</span><h1 className="inner-title">{publishedContent('en',s.id,'Bro World '+s.name,s.description).title}</h1><p className="lead">{publishedContent('en',s.id,'Bro World '+s.name,s.description).description}</p>{s.href&&<a className="primary" href={s.href}>Visit project ↗</a>}</div><section className="section"><p className="eyebrow">SOLUTION FOCUS</p><h2>Areas of focus</h2><div className="grid">{s.focus.map((f,i)=><article className="solution" key={f}><div className="tile-icon">0{i+1}</div><h3>{f}</h3></article>)}</div><p className="muted">Focus areas describe the solution scope, not a guarantee of commercially available functionality.</p></section><Link className="secondary" href="/solutions/">← All solutions</Link></main>}
