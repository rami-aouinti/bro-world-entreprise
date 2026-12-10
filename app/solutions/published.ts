import snapshot from '../generated/cms-content.json';
import type {Locale} from '../i18n';
const content:Record<string,{title:string;description:string}>=snapshot;
export function publishedContent(locale:Locale,slug:string,title:string,description:string){return content[locale+'/'+slug]??{title,description}}
