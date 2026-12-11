import {DocumentationCenter} from './documentation-center';
import {docsCopy} from './copy';
import {seoMetadata} from '../design/seo';
export const metadata=seoMetadata('en','/documentation/',docsCopy.en.title,docsCopy.en.intro);
export default function Page(){return <DocumentationCenter locale="en"/>}
