import {pageSeo} from './design/pages';
import {CorporateHome} from './home/corporate-home';
import {homepageCopy} from './home/copy';
export const metadata=pageSeo('en','home','Bro World | Digital solutions',homepageCopy.en.intro);
export default function Home(){return <CorporateHome locale="en"/>}
