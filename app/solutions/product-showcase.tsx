'use client';
import {useState} from 'react';
import {Dialog,DialogTitle,DialogContent,IconButton} from '@mui/material';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ZoomOutMapRounded from '@mui/icons-material/ZoomOutMapRounded';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import Link from 'next/link';
import {localizedPath,type Locale} from '../i18n';
import {SectionHeading,CorporateSection} from '../design/primitives';
import {solutions} from './catalog';
import manifest from './showcase.json';
type Text=Record<Locale,string>;
type Screenshot={product:string;file:string;width:number;height:number;title:Text;alt:Text;description:Text};
const items:Screenshot[]=manifest;
const copy={en:{eyebrow:'Product showcase',title:'Explore the actual interfaces',description:'Selected screenshots of our software projects.',open:'Enlarge screenshot',close:'Close',prev:'Previous screenshot',next:'Next screenshot',detail:'Discover solution'},de:{eyebrow:'Produktansichten',title:'Die tatsächlichen Oberflächen entdecken',description:'Ausgewählte Screenshots unserer Softwareprojekte.',open:'Screenshot vergrößern',close:'Schließen',prev:'Vorheriger Screenshot',next:'Nächster Screenshot',detail:'Lösung entdecken'},fr:{eyebrow:'Aperçu des produits',title:'Découvrez les véritables interfaces',description:'Une sélection de captures de nos projets logiciels.',open:'Agrandir la capture',close:'Fermer',prev:'Capture précédente',next:'Capture suivante',detail:'Découvrir la solution'}};
export function ProductShowcase({locale,product}:{locale:Locale;product?:string}){
 const c=copy[locale],entries=product?items.filter(x=>x.product===product):solutions.flatMap(s=>items.filter(x=>x.product===s.id).slice(0,1));
 const [active,setActive]=useState<number|null>(null);
 if(!entries.length)return null;
 const current=active===null?null:entries[active];
 return <CorporateSection id="product-showcase"><SectionHeading eyebrow={c.eyebrow} title={c.title} description={c.description}/><div className="showcase-grid">{entries.map((item,i)=><article className="showcase-card" key={item.file}><button type="button" className="showcase-preview" onClick={()=>setActive(i)} aria-label={c.open+': '+item.title[locale]}><img src={'/showcase/'+item.file} width={item.width} height={item.height} alt={item.alt[locale]} loading="lazy" decoding="async"/><span className="showcase-zoom"><ZoomOutMapRounded fontSize="small"/></span></button><div className="showcase-copy"><h3>{item.title[locale]}</h3><p>{item.description[locale]}</p>{!product&&<Link className="bw-text-link" href={localizedPath(locale,'/solutions/'+item.product+'/')}>{c.detail} ↗</Link>}</div></article>)}</div>
 <Dialog open={current!==null} onClose={()=>setActive(null)} fullWidth maxWidth="lg" onKeyDown={e=>{if(active===null)return;if(e.key==='ArrowLeft')setActive(Math.max(0,active-1));if(e.key==='ArrowRight')setActive(Math.min(entries.length-1,active+1))}}>{current&&<><DialogTitle className="showcase-dialog-title">{current.title[locale]}<IconButton aria-label={c.close} onClick={()=>setActive(null)}><CloseRounded/></IconButton></DialogTitle><DialogContent><img className="showcase-full" src={'/showcase/'+current.file} width={current.width} height={current.height} alt={current.alt[locale]}/><p>{current.description[locale]}</p><div className="showcase-controls"><IconButton aria-label={c.prev} disabled={active===0} onClick={()=>setActive(i=>Math.max(0,(i??0)-1))}><ChevronLeftRounded/></IconButton><span aria-live="polite">{(active??0)+1} / {entries.length}</span><IconButton aria-label={c.next} disabled={active===entries.length-1} onClick={()=>setActive(i=>Math.min(entries.length-1,(i??0)+1))}><ChevronRightRounded/></IconButton></div></DialogContent></>}</Dialog>
 </CorporateSection>
}
