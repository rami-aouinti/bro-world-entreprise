import {seoMetadata} from '../design/seo';
import {ContactForm} from './contact-form';
import {contactCopy} from './copy';
export const metadata=seoMetadata('en','/contact/',contactCopy.en.title,contactCopy.en.description);
export default function Contact(){return <main id="main" className="wrap section"><h1 className="inner-title">{contactCopy.en.title}</h1><p className="lead">{contactCopy.en.description}</p><ContactForm locale="en"/></main>}
