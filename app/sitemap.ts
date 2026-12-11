import type {MetadataRoute} from 'next';
import articles from './resources/articles.json';
import {solutions} from './solutions/catalog';
import {locales,localizedPath} from './i18n';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{const paths=['/','/solutions/','/technology/','/about/','/resources/','/contact/','/documentation/',...solutions.map(s=>'/solutions/'+s.id+'/'),...articles.map(a=>'/resources/'+a.slug+'/')];return paths.flatMap(path=>locales.map(locale=>({url:'https://bro-world.de'+localizedPath(locale,path),alternates:{languages:Object.fromEntries(locales.map(l=>[l,'https://bro-world.de'+localizedPath(l,path)]))}})))}
