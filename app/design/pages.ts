import {seoMetadata} from './seo';
import snapshot from '../generated/pages.json';
import type {Locale} from '../i18n';
export type PageContent={title:string;description:string;ctaLabel:string;ctaTarget:string;seoTitle:string;seoDescription:string};
const records:Record<string,PageContent>=snapshot;
export function pageOverride(locale:Locale,slug:string){return records[locale+'/'+slug]}
export function pageText(locale:Locale,slug:string,title:string,description:string){return pageOverride(locale,slug)??{title,description,ctaLabel:'',ctaTarget:'solutions',seoTitle:'',seoDescription:''}}
export function pageSeo(locale:Locale,slug:string,title:string,description:string){const p=pageOverride(locale,slug);return seoMetadata(locale,pageTarget(slug),p?.seoTitle||p?.title||title,p?.seoDescription||p?.description||description)}
export function pageTarget(target:string){return target==='home'?'/':'/'+target+'/'}
