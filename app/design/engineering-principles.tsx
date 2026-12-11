import type {Locale} from '../i18n';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import HubOutlined from '@mui/icons-material/HubOutlined';
import DevicesOutlined from '@mui/icons-material/DevicesOutlined';
const copy={en:[['Modular architecture','Independent services and clear boundaries.'],['API-first thinking','Explicit interfaces and connected workflows.'],['Modern experiences','Consistent, accessible interfaces.']],de:[['Modulare Architektur','Eigenständige Dienste und klare Grenzen.'],['API-first','Klare Schnittstellen und vernetzte Abläufe.'],['Moderne Erlebnisse','Konsistente, zugängliche Oberflächen.']],fr:[['Architecture modulaire','Services indépendants et limites claires.'],['Approche API-first','Interfaces explicites et workflows connectés.'],['Expériences modernes','Interfaces cohérentes et accessibles.']]};
const icons=[LayersOutlined,HubOutlined,DevicesOutlined];
export function EngineeringPrinciples({locale}:{locale:Locale}){return <div className="engineering-principles">{copy[locale].map(([title,description],i)=>{const Icon=icons[i];return <article key={title}><span className="engineering-icon"><Icon/></span><h3>{title}</h3><p>{description}</p></article>})}</div>}
