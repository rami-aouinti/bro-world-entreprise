import { Header } from './header';
const solutions = [
 {id:'commerce',name:'Commerce',category:'Digital commerce',description:'Explore a modular e-commerce platform built around independent services.',href:'https://shop.bro-world.de/'},
 {id:'shopware',name:'Shopware',category:'Commerce extensions',description:'Themes and extensions for flexible digital storefronts.'},
 {id:'crm',name:'CRM',category:'Customer relationships',description:'A solution area for managing customer relationships and business processes.'},
 {id:'workspace',name:'Workspace',category:'Productivity',description:'A solution area for connected work and collaboration.'},
 {id:'helpdesk',name:'HelpDesk',category:'Customer experience',description:'A solution area for structured customer support and ticket management.'},
 {id:'connect',name:'Connect',category:'Integration',description:'Connect applications and services through APIs and integration workflows.'}
];
export default function Home(){
 return <><Header/><main id="main">
 <section className="hero wrap"><div><p className="eyebrow">BRO WORLD / DIGITAL SOLUTIONS</p><h1>Engineering a more <span>connected world.</span></h1><p className="lead">Discover an ecosystem of software solutions for digital commerce, business operations and connected experiences.</p><div className="actions"><a className="primary" href="#solutions">Explore solutions <span aria-hidden="true">↗</span></a><a className="secondary" href="#technology">Our approach</a></div></div><div className="visual" aria-hidden="true"><div className="orbit"><div className="core">BW</div><span className="node n1">API</span><span className="node n2">UX</span><span className="node n3">Cloud</span><span className="node n4">Data</span></div><p>ONE CONNECTED ECOSYSTEM</p></div></section>
 <section className="strip"><div className="wrap"><span>MODULAR ARCHITECTURE</span><span>API-FIRST THINKING</span><span>MODERN USER EXPERIENCES</span></div></section>
 <section className="wrap section" id="solutions"><p className="eyebrow">OUR ECOSYSTEM</p><h2>Solutions for a digital world.</h2><p className="lead">Explore our software projects and solution areas. Availability varies by product.</p><div className="grid">{solutions.map((s,i)=><article className="solution" key={s.id}><div className="tile-icon" aria-hidden="true">{String(i+1).padStart(2,'0')}</div><p className="eyebrow">{s.category}</p><h3>Bro World {s.name}</h3><p>{s.description}</p>{s.href?<a href={s.href}>Explore project ↗</a>:<span className="muted">Solution overview · details to come</span>}</article>)}</div></section>
 <section className="wrap section" id="technology"><div className="tech"><p className="eyebrow">ENGINEERING</p><h2>Built around modern architecture.</h2><p>Our engineering approach emphasizes modularity, clear service boundaries and maintainable software.</p><div className="tags">{['Symfony','React','Shopware','Docker','Microservices','Event-driven architecture'].map(t=><span key={t}>{t}</span>)}</div></div></section>
 <section className="wrap section" id="about"><p className="eyebrow">ABOUT BRO WORLD</p><h2>Technology with purpose.</h2><p className="lead">Bro World brings together software projects and engineering experiments under a shared identity, with a focus on practical digital solutions.</p><a className="secondary" href="https://github.com/rami-aouinti">Explore our engineering projects ↗</a></section>
 </main><footer><div className="wrap footer"><strong>◈ BRO WORLD</strong><span>Digital solutions & software engineering</span><a href="#main">Back to top ↑</a></div></footer></>;
}
