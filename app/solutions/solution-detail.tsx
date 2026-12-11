import Link from 'next/link';
import {ChangelogCenter} from '../resources/changelog-center';
import {IntegrationMarketplace} from '../integrations/marketplace';
import {ProductFeatures} from './product-features';
import {ProductExperience,ProductSectionNav} from './product-experience';
import {ProductDocumentation} from '../documentation/documentation-center';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import {CorporateSection,SectionHeading} from '../design/primitives';
import {CorporateAction} from '../design/actions';
import {IndustryCases} from '../industries/industry-cases';
import {ProductShowcase} from './product-showcase';
import {ProductIcon} from '../design/product-icon';
import {solutions} from './catalog';
import {publishedContent} from './published';
import {localizedPath,navText,productCopy,type Locale} from '../i18n';
import {detailCopy} from './detail-copy';
const relatedIds=[['shopware','connect'],['commerce','connect'],['helpdesk','workspace'],['crm','connect'],['crm','workspace'],['commerce','workspace']];
export function SolutionDetail({locale,index}:{locale:Locale;index:number}){
 const s=solutions[index],c=detailCopy[locale],t=navText[locale],href=(p:string)=>localizedPath(locale,p);
 const localized=locale==='en'?null:productCopy[locale][index];
 const category=localized?.[0]??s.category,focus=localized?.[2]??s.focus;
 const content=publishedContent(locale,s.id,'Bro World '+s.name,localized?.[1]??s.description);
 const status=c.status[s.status==='Public project'?0:s.status==='Project overview'?1:2];
 return <main id="main" className={'product-page product-page-'+s.id}>
 <div className="wrap product-intro"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href={href('/')}>{c.home}</Link><span aria-hidden="true"> / </span><Link href={href('/solutions/')}>{t.solutions}</Link><span aria-hidden="true"> / </span><span aria-current="page">{s.name}</span></nav>
 <div className="product-hero premium-product-hero"><div className="product-hero-copy"><div className="product-identity"><ProductIcon id={s.id}/><div><p className="eyebrow">{category}</p><span className="status-label">{status}</span></div></div><h1>{content.title}</h1><p className="lead">{content.description}</p><div className="bw-actions">{s.href&&<a className="primary" href={s.href}>{c.visit}<ArrowOutwardRounded fontSize="small"/></a>}<CorporateAction href={href('/contact/')+'?product='+encodeURIComponent(s.id)} variant={s.href?'outlined':'contained'}>{c.contact}</CorporateAction><CorporateAction href={href('/contact/')+'?kind=demo&product='+encodeURIComponent(s.id)} variant="outlined">{locale==='de'?'Demo anfragen':locale==='fr'?'Demander une démo':'Request a demo'}</CorporateAction></div></div><aside className="product-workflow"><p className="eyebrow">{c.workflow}</p><div className="product-workflow-steps">{c.steps[index].map((step,i)=><div className="product-step" key={step}><span className="product-step-index">{String(i+1).padStart(2,'0')}</span><strong>{step}</strong>{i<2&&<ArrowForwardRounded className="product-step-arrow" fontSize="small"/>}</div>)}</div><p className="muted">{c.example}</p></aside></div></div>
 <ProductSectionNav locale={locale} product={s.id}/>
 <ProductExperience locale={locale} solution={s}/>
 <CorporateSection id="solution-focus"><SectionHeading eyebrow={c.focus} title={c.scope}/><div className="editorial-grid premium-focus">{focus.map((f,i)=><article className="editorial-item" key={f}><span className="product-focus-number">{String(i+1).padStart(2,'0')}</span><h3>{f}</h3><p>{c.descriptions[index][i]}</p></article>)}</div><p className="muted">{c.notice}</p></CorporateSection>
 <ProductFeatures locale={locale} product={s.id}/>
 <IndustryCases locale={locale} product={s.id}/>
 <ProductShowcase locale={locale} product={s.id}/>
 <IntegrationMarketplace locale={locale} product={s.id}/>
 <ProductDocumentation locale={locale} product={s.id}/>
 <ChangelogCenter locale={locale} product={s.id}/>
 <div className="product-related-band"><CorporateSection id="related-solutions"><SectionHeading title={c.related}/><div className="product-related-grid">{relatedIds[index].map(id=>{const r=solutions.find(x=>x.id===id)!;const i=solutions.indexOf(r);const p=locale==='en'?r.category:productCopy[locale][i][0];return <Link className="product-related-card premium-related-link" href={href('/solutions/'+id+'/')} key={id}><ProductIcon id={id}/><div><h3>Bro World {r.name}</h3><p>{p}</p></div><ArrowOutwardRounded fontSize="small"/></Link>})}</div></CorporateSection></div>
 <section className="wrap product-contact-section"><div className="home-contact"><div><h2>{c.contact}</h2><p>{c.contactText}</p></div><CorporateAction href={href('/contact/')+'?product='+encodeURIComponent(s.id)}>{c.contact}</CorporateAction></div><Link className="bw-text-link product-back" href={href('/solutions/')}>← {c.all}</Link></section>
 </main>
}
