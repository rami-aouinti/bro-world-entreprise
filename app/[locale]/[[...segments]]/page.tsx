import {LegalPage,legalMetadata} from '../../legal/legal-page';
import {DocumentationCenter} from '../../documentation/documentation-center';
import {docsCopy} from '../../documentation/copy';
import articles from '../../resources/articles.json';
import {ResourceCenter,ResourceArticle} from '../../resources/resource-center';
import {resourceCopy} from '../../resources/copy';
import {AboutCompany,EngineeringPage} from '../../company/company-pages';
import {companyCopy} from '../../company/copy';
import {ContactExperience} from '../../contact/contact-experience';
import {contactCopy} from '../../contact/copy';
import {seoMetadata} from '../../design/seo';
import {pageOverride,pageTarget} from '../../design/pages';
import {SolutionDetail} from '../../solutions/solution-detail';
import {CorporateHome} from '../../home/corporate-home';
import {homepageCopy} from '../../home/copy';
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {solutions} from '../../solutions/catalog';
import {publishedContent} from '../../solutions/published';
import {ProductIcon} from '../../design/product-icon';
import {localizedPath,navText,productCopy,type Locale} from '../../i18n';
type Params={locale:string;segments?:string[]};
type Props={params:Promise<Params>};
export const dynamicParams=false;
const copy={
de:{hero:'Wir gestalten eine vernetzte digitale Welt.',intro:'Entdecken Sie ein Ökosystem von Softwarelösungen für digitalen Handel, Geschäftsprozesse und vernetzte Erlebnisse.',catalog:'Entdecken Sie unsere Lösungen.',tech:'Architektur, die verbindet.',techText:'Klare Schnittstellen, modulare Dienste und wartbare Software bilden die Grundlage unserer technischen Arbeit.',about:'Technologie mit einem Ziel.',aboutText:'Bro World ist ein unabhängiges Ökosystem von Softwareprojekten für Handel, Geschäftsprozesse und Integration.',resources:'Ressourcen für Entwickler',resourcesText:'Entdecken Sie unsere öffentlichen Engineering-Projekte auf GitHub.',focus:'Schwerpunkte',detail:'Lösung entdecken',visit:'Projekt besuchen',notice:'Die Schwerpunkte beschreiben den Lösungsbereich und sind keine Garantie kommerzieller Verfügbarkeit.'},
fr:{hero:'Construire un monde digital plus connecté.',intro:'Découvrez un écosystème de solutions logicielles pour le commerce digital, les opérations métier et les expériences connectées.',catalog:'Découvrez nos solutions.',tech:'Une architecture qui connecte.',techText:'Des interfaces claires, des services modulaires et des logiciels maintenables constituent notre approche technique.',about:'La technologie au service des usages.',aboutText:'Bro World est un écosystème indépendant de projets logiciels pour le commerce, les opérations métier et l’intégration.',resources:'Ressources pour les développeurs',resourcesText:'Découvrez nos projets d’ingénierie publics sur GitHub.',focus:'Domaines fonctionnels',detail:'Découvrir la solution',visit:'Visiter le projet',notice:'Les domaines décrivent le périmètre de la solution, sans garantie de disponibilité commerciale.'}
} as const;
export function generateStaticParams(){return [{segments:[]},...['solutions','technology','about','resources','contact','documentation','impressum','privacy'].map(x=>({segments:[x]})),...solutions.map(s=>({segments:['solutions',s.id]})),...articles.map(a=>({segments:['resources',a.slug]}))]}
function resolve(p:Params){if(p.locale!=='de'&&p.locale!=='fr')notFound();const locale: 'de'|'fr'=p.locale,segments=p.segments||[];const section=segments[0]||'';const index=section==='solutions'&&segments.length===2?solutions.findIndex(s=>s.id===segments[1]):-1;if(segments.length>1&&index<0&&!(section==='resources'&&segments.length===2&&articles.some(a=>a.slug===segments[1]))||segments.length===1&&!['solutions','technology','about','resources','contact','documentation','impressum','privacy'].includes(section))notFound();return {locale,section,index,segments}}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {locale,section,index,segments}=resolve(await params);if(section==='impressum'||section==='privacy')return legalMetadata(locale,section);if(section==='documentation')return seoMetadata(locale,'/documentation/',docsCopy[locale].title,docsCopy[locale].intro);if(section==='resources'){const a=articles.find(x=>x.slug===segments[1]);if(a)return seoMetadata(locale,'/resources/'+a.slug+'/',a[locale].title,a[locale].intro);const c=resourceCopy[locale],p=pageOverride(locale,'resources');return seoMetadata(locale,'/resources/',p?.seoTitle||p?.title||c.title,p?.seoDescription||p?.description||c.intro)}if(section==='contact')return seoMetadata(locale,'/contact/',contactCopy[locale].title,contactCopy[locale].description);if(section==='about'||section==='technology'){const c=companyCopy[locale],p=pageOverride(locale,section);return seoMetadata(locale,'/'+section+'/',p?.seoTitle||p?.title||c[section],p?.seoDescription||p?.description||c[section==='about'?'aboutText':'technologyText'])}const c=copy[locale];const title=index>=0?publishedContent(locale,solutions[index].id,'Bro World '+solutions[index].name,productCopy[locale][index][1]).title:section==='solutions'?c.catalog:section==='technology'?c.tech:section==='about'?c.about:section==='resources'?c.resources:homepageCopy[locale].hero;const override=index<0?pageOverride(locale,section||'home'):undefined;const path='/'+segments.join('/')+(segments.length?'/':'');return seoMetadata(locale,path,override?.seoTitle||override?.title||title,override?.seoDescription||override?.description||(index>=0?publishedContent(locale,solutions[index].id,'Bro World '+solutions[index].name,productCopy[locale][index][1]).description:section==='technology'?c.techText:section==='about'?c.aboutText:section==='resources'?c.resourcesText:section?c.intro:homepageCopy[locale].intro))}
export default async function LocalizedPage({params}:Props){const {locale,section,index,segments}=resolve(await params);const c=copy[locale],t=navText[locale],href=(p:string)=>localizedPath(locale,p);if(section==='contact')return <ContactExperience locale={locale}/>;const page=pageOverride(locale,section||'home');if(index>=0)return <SolutionDetail locale={locale} index={index}/>;
if(section==='impressum'||section==='privacy')return <LegalPage locale={locale} kind={section}/>;
if(section==='documentation')return <DocumentationCenter locale={locale}/>;
if(section==='about')return <AboutCompany locale={locale}/>;
if(section==='technology')return <EngineeringPage locale={locale}/>;
if(section==='resources')return segments.length===2?<ResourceArticle locale={locale} slug={segments[1]}/>:<ResourceCenter locale={locale}/>;
if(!section)return <CorporateHome locale={locale}/>;
return <main id="main"><section className="wrap section ecosystem-section"><p className="eyebrow">{t.ecosystem}</p><h1 className="inner-title">{page?.title||c.catalog}</h1><p className="lead">{page?.description||c.intro}</p><div className="grid">{solutions.map((s,i)=><article className="solution ecosystem-card" key={s.id}><ProductIcon id={s.id}/><p className="eyebrow">{productCopy[locale][i][0]}</p><h3>{publishedContent(locale,s.id,'Bro World '+s.name,productCopy[locale][i][1]).title}</h3><p>{publishedContent(locale,s.id,'Bro World '+s.name,productCopy[locale][i][1]).description}</p><Link href={href('/solutions/'+s.id+'/')}>{c.detail} ↗</Link></article>)}</div>{page?.ctaLabel&&<Link className="primary" href={href(pageTarget(page.ctaTarget))}>{page.ctaLabel} ↗</Link>}</section></main>}
