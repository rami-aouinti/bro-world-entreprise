import {seoMetadata} from '../../design/seo';
import type {Metadata} from 'next';
import {SolutionDetail} from '../solution-detail';
import {notFound} from 'next/navigation';
import {solutions} from '../catalog';
import {publishedContent} from '../published';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return solutions.map(s=>({slug:s.id}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const s=solutions.find(x=>x.id===slug);if(!s)return {};const content=publishedContent('en',s.id,'Bro World '+s.name,s.description);return seoMetadata('en','/solutions/'+s.id+'/',content.title,content.description)}
export default async function Detail({params}:Props){const {slug}=await params;const s=solutions.find(x=>x.id===slug);if(!s)notFound();return <SolutionDetail locale="en" index={solutions.indexOf(s)}/>}
