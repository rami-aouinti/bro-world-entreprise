import Link from 'next/link';
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined';
import SupportAgentOutlined from '@mui/icons-material/SupportAgentOutlined';
import HubOutlined from '@mui/icons-material/HubOutlined';
import {CorporateSection,SectionHeading} from '../design/primitives';
import {ProductIcon} from '../design/product-icon';
import {solutions} from '../solutions/catalog';
import {localizedPath,type Locale} from '../i18n';
import {industryCases} from './cases';
const icons=[StorefrontOutlined,SupportAgentOutlined,HubOutlined];
const copy={en:{eyebrow:'Industries & use cases',title:'Explore solutions around your business needs.',description:'Illustrative scenarios for evaluating complementary software projects.',goal:'Intended outcome',related:'Related solutions',notice:'Examples describe potential use cases, not customer deployments or guaranteed product capabilities.',contact:'Discuss this use case'},de:{eyebrow:'Branchen & Anwendungsfälle',title:'Lösungen passend zu Ihrem Geschäftsbedarf.',description:'Beispielhafte Szenarien zur Bewertung ergänzender Softwareprojekte.',goal:'Angestrebtes Ergebnis',related:'Passende Lösungen',notice:'Die Beispiele beschreiben mögliche Anwendungsfälle, keine Kundeninstallationen oder garantierten Produktfunktionen.',contact:'Anwendungsfall besprechen'},fr:{eyebrow:'Secteurs & cas d’usage',title:'Des solutions autour de vos besoins métier.',description:'Des scénarios illustratifs pour évaluer des projets logiciels complémentaires.',goal:'Objectif envisagé',related:'Solutions associées',notice:'Ces exemples décrivent des usages possibles, pas des déploiements clients ni des fonctionnalités garanties.',contact:'Discuter de ce cas d’usage'}};
export function IndustryCases({locale,product}:{locale:Locale;product?:string}){
 const c=copy[locale],entries=industryCases.filter(x=>!product||x.products.includes(product));
 if(!entries.length)return null;
 return <CorporateSection id="use-cases"><SectionHeading eyebrow={c.eyebrow} title={c.title} description={c.description}/><div className={'industry-grid'+(product?' industry-single':'')}>{entries.map(item=>{const p=item[locale],Icon=icons[industryCases.indexOf(item)];return <article className="industry-card premium-industry" key={item.id}><div className="industry-intro"><span className="engineering-icon"><Icon/></span><h3>{p.title}</h3><p>{p.need}</p></div><div className="industry-detail"><ol className="industry-steps">{p.steps.map(step=><li key={step}>{step}</li>)}</ol><div className="industry-outcome"><strong>{c.goal}</strong><p>{p.outcome}</p></div><p className="industry-related-label">{c.related}</p><div className="home-related">{item.products.map(id=><Link key={id} href={localizedPath(locale,'/solutions/'+id+'/')}><ProductIcon id={id}/><span>{solutions.find(s=>s.id===id)?.name}</span><span aria-hidden="true">↗</span></Link>)}</div><Link className="bw-text-link industry-contact" href={localizedPath(locale,'/contact/')}>{c.contact} ↗</Link></div></article>})}</div><p className="muted industry-notice">{c.notice}</p></CorporateSection>
}
