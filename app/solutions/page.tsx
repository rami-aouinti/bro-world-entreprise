import type {Metadata} from 'next';
import Link from 'next/link';
import {ProductIcon} from '../design/product-icon';
import {solutions} from './catalog';
import {publishedContent} from './published';
export const metadata:Metadata={title:'Solutions | Bro World',description:'Explore the Bro World digital solutions portfolio.'};
export default function Solutions(){return <main id="main" className="wrap section"><p className="eyebrow">PRODUCT PORTFOLIO</p><h1 className="inner-title">Explore our solutions.</h1><p className="lead">Discover our projects and solution areas across commerce, business and integration.</p><div className="grid">{solutions.map(s=><article className="solution" key={s.id}><ProductIcon id={s.id}/><p className="eyebrow">{s.category}</p><h3>{publishedContent('en',s.id,'Bro World '+s.name,s.description).title}</h3><p>{publishedContent('en',s.id,'Bro World '+s.name,s.description).description}</p><span className="status-label">{s.status}</span><Link className="detail-link" href={'/solutions/'+s.id+'/'}>Discover solution ↗</Link></article>)}</div></main>}
