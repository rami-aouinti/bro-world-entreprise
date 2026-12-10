import type { Metadata } from 'next';
import './globals.scss';
import {CorporateTheme} from './design/theme';
import {Header} from './header';
import {LocalizedFooter} from './localized-shell';
export const metadata: Metadata = { metadataBase: new URL('https://bro-world.de'), title: 'Bro World | Digital solutions', description: 'Explore the Bro World software ecosystem: commerce, customer experience and connected platforms.' };
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en" suppressHydrationWarning><body><CorporateTheme><Header/>{children}<LocalizedFooter/></CorporateTheme></body></html>;
}
