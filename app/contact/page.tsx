import {seoMetadata} from '../design/seo';
import {ContactExperience} from './contact-experience';
import {contactCopy} from './copy';
export const metadata=seoMetadata('en','/contact/',contactCopy.en.title,contactCopy.en.description);
export default function Contact(){return <ContactExperience locale="en"/>}
