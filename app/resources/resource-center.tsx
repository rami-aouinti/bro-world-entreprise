import {ChangelogCenter} from './changelog-center';
import {IntegrationMarketplace} from '../integrations/marketplace';
import Link from 'next/link';
import {DocumentationLink} from '../documentation/documentation-center';
import articles from './articles.json';
import {resourceCopy} from './copy';
import {ArticleCards} from './article-cards';
import {CorporateSection,CorporateGrid,CorporateCard,SectionHeading} from '../design/primitives';
import {CorporateAction} from '../design/actions';
import {pageText,pageTarget} from '../design/pages';
import {localizedPath,type Locale} from '../i18n';
const repos=[['Bro World Commerce','bro-world-cqrs-symfony-7'],['Bro World Shopware','shopware-bro-world'],['Bro World Enterprise','bro-world-entreprise']];
export function ResourceCenter({locale}:{locale:Locale}){const c=resourceCopy[locale],p=pageText(locale,'resources',c.title,c.intro);return <main id="main" className="resource-page"><div className="wrap section resource-intro"><p className="eyebrow">BRO WORLD / {c.insights}</p><h1 className="inner-title">{p.title}</h1><p className="lead">{p.description}</p>{p.ctaLabel&&<CorporateAction href={localizedPath(locale,pageTarget(p.ctaTarget))}>{p.ctaLabel}</CorporateAction>}</div><CorporateSection id="insights"><SectionHeading title={c.insights}/><ArticleCards locale={locale} filter/></CorporateSection><IntegrationMarketplace locale={locale}/><ChangelogCenter locale={locale}/><CorporateSection id="documentation-entry"><DocumentationLink locale={locale}/></CorporateSection><CorporateSection id="repositories"><SectionHeading title={c.repos}/><CorporateGrid>{repos.map(([name,repo])=><CorporateCard key={repo}><h3>{name}</h3><a className="bw-text-link" href={'https://github.com/rami-aouinti/'+repo}>GitHub ↗</a></CorporateCard>)}</CorporateGrid></CorporateSection></main>}
export function ResourceArticle({locale,slug}:{locale:Locale;slug:string}){const a=articles.find(x=>x.slug===slug)!;const c=resourceCopy[locale],p=a[locale];return <main id="main" className="wrap section resource-article"><Link className="bw-text-link" href={localizedPath(locale,'/resources/')}>← {c.back}</Link><header><p className="eyebrow">{c[a.category as 'architecture'|'integration'|'delivery']}</p><h1>{p.title}</h1><p className="lead">{p.intro}</p></header><article>{p.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}</article>{a.source&&<div className="bw-card"><h2>{c.source}</h2><a className="bw-text-link" href={a.source}>GitHub ↗</a></div>}</main>}
export function ResourcePreview({locale}:{locale:Locale}){const c=resourceCopy[locale];return <CorporateSection id="home-insights"><SectionHeading title={c.insights}/><ArticleCards locale={locale}/><div className="bw-actions company-actions"><CorporateAction href={localizedPath(locale,'/resources/')} variant="outlined">{c.more}</CorporateAction></div></CorporateSection>}
