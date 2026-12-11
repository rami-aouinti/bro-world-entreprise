import type {ReactNode} from 'react';
export function SectionHeading({eyebrow,title,description}:{eyebrow?:string;title:string;description?:string}){return <div className="bw-section-heading">{eyebrow&&<p className="eyebrow bw-eyebrow">{eyebrow}</p>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>}
export function CorporateSection({children,id}:{children:ReactNode;id?:string}){return <section className="wrap bw-section" id={id}>{children}</section>}
export function CorporateGrid({children}:{children:ReactNode}){return <div className="bw-grid">{children}</div>}
export function CorporateCard({children}:{children:ReactNode}){return <article className="bw-card">{children}</article>}
