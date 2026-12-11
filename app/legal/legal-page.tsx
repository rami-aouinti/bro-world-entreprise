import Link from 'next/link';
import {seoMetadata} from '../design/seo';
import {localizedPath,type Locale} from '../i18n';
import {legalCopy} from './copy';
export type LegalKind='impressum'|'privacy';
export function legalMetadata(locale:Locale,kind:LegalKind){const c=legalCopy[locale];return {...seoMetadata(locale,'/'+kind+'/',kind==='impressum'?c.imprint:c.privacy,c.draft),robots:{index:false,follow:true}}}
export function LegalPage({locale,kind}:{locale:Locale;kind:LegalKind}){const c=legalCopy[locale];return <main id="main" className="wrap section legal-page"><p className="eyebrow">{c.legal}</p><h1>{kind==='impressum'?c.imprint:c.privacy}</h1><p className="legal-draft" role="note">{c.draft}</p><div className="bw-card"><p>{kind==='impressum'?c.identity:c.data}</p><Link className="bw-text-link" href={localizedPath(locale,kind==='impressum'?'/privacy/':'/impressum/')}>{kind==='impressum'?c.privacy:c.imprint} ↗</Link></div></main>}
