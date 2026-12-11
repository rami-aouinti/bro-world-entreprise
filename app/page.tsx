import {pageOverride,pageSeo,pageTarget} from './design/pages';
import {brandAssets} from './design/brand';
import {BrandVisual} from './design/brand-visual';
import Link from 'next/link';
import {ProductIcon} from './design/product-icon';
import {CorporateAction} from './design/actions';
import { solutions } from './solutions/catalog';
import {publishedContent} from './solutions/published';
export const metadata=pageSeo('en','home','Bro World | Digital solutions','Explore the Bro World software ecosystem: commerce, customer experience and connected platforms.');
export default function Home(){const page=pageOverride('en','home');
 return <main id="main"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"Bro World",url:"https://bro-world.de/",inLanguage:["en","de","fr"]}).replace(/</g,"\\u003c")}}/>
 <section className="hero wrap"><div><p className="eyebrow">BRO WORLD / DIGITAL SOLUTIONS</p><h1>{page?page.title:<>Engineering a more <span>connected world.</span></>}</h1><p className="lead">{page?.description||'Discover an ecosystem of software solutions for digital commerce, business operations and connected experiences.'}</p><div className="actions"><CorporateAction href={page?.ctaLabel?pageTarget(page.ctaTarget):"/solutions/"}>{page?.ctaLabel||"Explore solutions"}</CorporateAction><CorporateAction href="/technology/" variant="outlined">Our approach</CorporateAction></div></div><div className="visual" aria-hidden="true">{brandAssets.hero?<img className="brand-hero" src={brandAssets.hero.src} alt=""/>:<><div className="orbit"><div className="core">BW</div><span className="node n1">API</span><span className="node n2">UX</span><span className="node n3">Cloud</span><span className="node n4">Data</span></div><p>ONE CONNECTED ECOSYSTEM</p></>}</div></section>
 <section className="strip"><div className="wrap"><span>MODULAR ARCHITECTURE</span><span>API-FIRST THINKING</span><span>MODERN USER EXPERIENCES</span></div></section>
 <section className="wrap section" id="solutions"><p className="eyebrow">OUR ECOSYSTEM</p><h2>Solutions for a digital world.</h2><p className="lead">Explore our software projects and solution areas. Availability varies by product.</p><div className="grid">{solutions.map(s=><article className="solution" key={s.id}><ProductIcon id={s.id}/><p className="eyebrow">{s.category}</p><h3>{publishedContent('en',s.id,'Bro World '+s.name,s.description).title}</h3><p>{publishedContent('en',s.id,'Bro World '+s.name,s.description).description}</p><Link href={'/solutions/'+s.id+'/'}>Discover solution ↗</Link></article>)}</div></section>
 <BrandVisual/>
 <section className="wrap section homepage-engineering" id="technology"><div className="tech"><p className="eyebrow">ENGINEERING</p><h2>Built around modern architecture.</h2><p>Our engineering approach emphasizes modularity, clear service boundaries and maintainable software.</p><div className="tags">{['Symfony','React','Shopware','Docker','Microservices','Event-driven architecture'].map(t=><span key={t}>{t}</span>)}</div></div></section>
 <section className="wrap section" id="about"><p className="eyebrow">ABOUT BRO WORLD</p><h2>Technology with purpose.</h2><p className="lead">Bro World brings together software projects and engineering experiments under a shared identity, with a focus on practical digital solutions.</p><a className="secondary" href="https://github.com/rami-aouinti">Explore our engineering projects ↗</a></section>
 </main>;
}
