import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return [{locale:'de'},{locale:'fr'}]}
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(locale!=='de'&&locale!=='fr')notFound();return <div lang={locale}>{children}</div>}
