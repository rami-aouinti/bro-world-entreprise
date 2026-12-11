import {notFound} from 'next/navigation';
import {seoMetadata} from '../../design/seo';
import articles from '../articles.json';
import {ResourceArticle} from '../resource-center';
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return seoMetadata('en','/resources/'+slug+'/',a.en.title,a.en.intro)}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!articles.some(a=>a.slug===slug))notFound();return <ResourceArticle locale="en" slug={slug}/>}
