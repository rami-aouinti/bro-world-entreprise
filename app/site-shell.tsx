'use client';
import {usePathname} from 'next/navigation';
import {Header} from './header';
import {LocalizedFooter} from './localized-shell';
export function SiteShell({children}:{children:React.ReactNode}){const path=usePathname();return path==='/admin'||path.startsWith('/admin/')?<>{children}</>:<><Header/>{children}<LocalizedFooter/></>}
