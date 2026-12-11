import {pageSeo} from '../design/pages';
import {SolutionPortfolio,portfolioCopy} from './portfolio';
export const metadata=pageSeo('en','solutions',portfolioCopy.en.title,portfolioCopy.en.intro);
export default function Page(){return <SolutionPortfolio locale="en"/>}
