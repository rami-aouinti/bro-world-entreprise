'use client';
import {usePathname} from 'next/navigation';
import {Header} from './header';
import {localeFromPath,navText} from './i18n';
import {LocalizedFooter} from './localized-shell';
export function SiteShell({children}:{children:React.ReactNode}){const path=usePathname();return path==='/admin'||path.startsWith('/admin/')?<>{children}</>:<><a className="skip-link" href="#main">{navText[localeFromPath(path)].skip}</a><Header/>{children}<LocalizedFooter/></>}
