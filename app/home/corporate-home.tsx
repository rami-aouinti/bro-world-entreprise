import Link from 'next/link';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import HubOutlined from '@mui/icons-material/HubOutlined';
import DevicesOutlined from '@mui/icons-material/DevicesOutlined';
import {CorporateSection,SectionHeading} from '../design/primitives';
import {CorporateAction} from '../design/actions';
import {EcosystemVisual} from '../design/ecosystem-visual';
import {EngineeringPrinciples} from '../design/engineering-principles';
import {BrandVisual} from '../design/brand-visual';
import {ProductIcon} from '../design/product-icon';
import {pageOverride,pageTarget} from '../design/pages';
import {IndustryCases} from '../industries/industry-cases';
import {ResourcePreview} from '../resources/resource-center';
import {ProductShowcase} from '../solutions/product-showcase';
import {solutions} from '../solutions/catalog';
import {publishedContent} from '../solutions/published';
import {localizedPath,productCopy,type Locale} from '../i18n';
import {homepageCopy} from './copy';
const icons=[LayersOutlined,HubOutlined,DevicesOutlined];
export function CorporateHome({locale}:{locale:Locale}){
 const c=homepageCopy[locale],page=pageOverride(locale,'home'),href=(p:string)=>localizedPath(locale,p);
 return <main id="main" className="corporate-home">
 {locale==='en'&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"Bro World",url:"https://bro-world.de/",inLanguage:["en","de","fr"]}).replace(/</g,"\\u003c")}}/>}
 <section className="hero wrap public-hero premium-home-hero"><div className="premium-hero-copy"><p className="eyebrow">BRO WORLD / DIGITAL SOLUTIONS</p><h1>{page?.title||c.hero}</h1><p className="lead">{page?.description||c.intro}</p><div className="bw-actions"><CorporateAction href={href(page?.ctaLabel?pageTarget(page.ctaTarget):'/solutions/')}>{page?.ctaLabel||c.explore}</CorporateAction><CorporateAction href={href('/technology/')} variant="outlined">{c.approach}</CorporateAction></div></div><EcosystemVisual locale={locale}/></section>
 <div className="strip home-principles premium-principles"><div className="wrap">{c.principles.map((p,i)=>{const Icon=icons[i];return <span key={p}><Icon fontSize="small"/>{p}</span>})}</div></div>
 <CorporateSection id="solutions"><SectionHeading eyebrow={c.ecosystem} title={c.catalog} description={c.catalogText}/><div className="home-product-directory">{solutions.map((s,i)=>{const category=locale==='en'?s.category:productCopy[locale][i][0];const content=publishedContent(locale,s.id,'Bro World '+s.name,locale==='en'?s.description:productCopy[locale][i][1]);return <article className="home-solution premium-product" key={s.id}><div className="premium-product-identity"><ProductIcon id={s.id}/><div><p className="editorial-kicker">{category}</p><h3>{content.title}</h3></div></div><p className="premium-product-description">{content.description}</p><Link className="bw-text-link premium-product-link" href={href('/solutions/'+s.id+'/')}>{c.detail} <span aria-hidden="true">↗</span></Link></article>})}</div><p className="muted home-availability">{c.status}</p></CorporateSection>
 <div className="home-value-band"><CorporateSection id="why-bro-world"><SectionHeading eyebrow={c.why} title={c.whyTitle} description={c.whyText}/><div className="editorial-grid premium-benefits">{c.benefits.map(([title,description],i)=>{const Icon=icons[i];return <article className="editorial-item" key={title}><span className="engineering-icon"><Icon/></span><h3>{title}</h3><p>{description}</p></article>})}</div></CorporateSection></div>
 <IndustryCases locale={locale}/>
 <BrandVisual/>
 <section className="wrap section homepage-engineering" id="technology"><div className="premium-engineering"><div className="premium-engineering-intro"><SectionHeading eyebrow={c.engineering} title={c.tech} description={c.techText}/><div className="bw-actions home-tech-actions"><CorporateAction href={href('/technology/')} variant="outlined">{c.resources}</CorporateAction></div></div><div className="premium-engineering-detail"><EngineeringPrinciples locale={locale}/><div className="tags">{['Symfony','React','Next.js','Shopware','Docker','Microservices','CQRS'].map(t=><span key={t}>{t}</span>)}</div></div></div></section>
 <ProductShowcase locale={locale}/>
 <CorporateSection id="about"><div className="home-about"><SectionHeading eyebrow="BRO WORLD" title={c.about} description={c.aboutText}/><div className="bw-actions"><CorporateAction href={href('/about/')} variant="outlined">{c.aboutAction}</CorporateAction><Link className="bw-text-link" href={href('/resources/')}>{c.resourcesAction} ↗</Link></div></div></CorporateSection>
 <ResourcePreview locale={locale}/>
 <section className="wrap home-contact-section" id="contact"><div className="home-contact"><div><h2>{c.contact}</h2><p>{c.contactText}</p></div><CorporateAction href={href('/contact/')}>{c.contactAction}</CorporateAction></div></section>
 </main>
}
