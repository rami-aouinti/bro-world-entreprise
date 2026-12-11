import {brandAssets} from './design/brand';
import type { Metadata } from 'next';
import './globals.scss';
import './design/corporate.scss';
import {CorporateTheme} from './design/theme';
import {SiteShell} from './site-shell';
export const metadata: Metadata = { ...(brandAssets.favicon?{icons:{icon:brandAssets.favicon.src}}:{}), metadataBase: new URL('https://bro-world.de'), title: 'Bro World | Digital solutions', description: 'Explore the Bro World software ecosystem: commerce, customer experience and connected platforms.' };
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en" suppressHydrationWarning><body><CorporateTheme><SiteShell>{children}</SiteShell></CorporateTheme></body></html>;
}
