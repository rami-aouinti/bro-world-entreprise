import {pageSeo} from '../design/pages';
import {resourceCopy} from './copy';
import {ResourceCenter} from './resource-center';
export const metadata=pageSeo('en','resources',resourceCopy.en.title,resourceCopy.en.intro);
export default function Page(){return <ResourceCenter locale="en"/>}
