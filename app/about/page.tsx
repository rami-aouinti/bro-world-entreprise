import {pageSeo} from '../design/pages';
import {companyCopy} from '../company/copy';
import {AboutCompany} from '../company/company-pages';
export const metadata=pageSeo('en','about',companyCopy.en.about,companyCopy.en.aboutText);
export default function Page(){return <AboutCompany locale="en"/>}
