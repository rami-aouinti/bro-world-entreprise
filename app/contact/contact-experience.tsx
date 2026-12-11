import Link from 'next/link';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import MonitorOutlined from '@mui/icons-material/MonitorOutlined';
import {ContactForm} from './contact-form';
import {contactCopy} from './copy';
import {contactExperience} from './experience-copy';
import {localizedPath,type Locale} from '../i18n';
export function ContactExperience({locale}:{locale:Locale}){const t=contactCopy[locale],c=contactExperience[locale];return <main id="main" className="wrap section contact-page"><p className="eyebrow">{c.eyebrow}</p><h1 className="inner-title">{t.title}</h1><p className="lead">{t.description}</p><div className="contact-layout"><aside className="contact-options"><article className="bw-card"><span className="engineering-icon"><ChatOutlined/></span><h2>{c.general}</h2><p>{c.generalText}</p></article><article className="bw-card"><span className="engineering-icon"><MonitorOutlined/></span><h2>{c.demo}</h2><p>{c.demoText}</p></article><p className="muted">{c.notice}</p><Link className="bw-text-link" href={localizedPath(locale,'/solutions/')}>{c.next} ↗</Link></aside><ContactForm locale={locale}/></div></main>}
