import {pageSeo} from '../design/pages';
import {companyCopy} from '../company/copy';
import {EngineeringPage} from '../company/company-pages';
export const metadata=pageSeo('en','technology',companyCopy.en.technology,companyCopy.en.technologyText);
export default function Page(){return <EngineeringPage locale="en"/>}
