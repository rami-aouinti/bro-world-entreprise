import type { Metadata } from 'next';
import './globals.scss';
import {CorporateTheme} from './design/theme';
import {Header} from './header';
import Link from 'next/link';
export const metadata: Metadata = { metadataBase: new URL('https://bro-world.de'), title: 'Bro World | Digital solutions', description: 'Explore the Bro World software ecosystem: commerce, customer experience and connected platforms.' };
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en" suppressHydrationWarning><body><CorporateTheme><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<footer><div className="wrap corporate-footer"><div><strong>◈ BRO WORLD</strong><p>Digital solutions &amp; software engineering</p></div><div><h3>Explore</h3><Link href="/solutions/">Solutions</Link><Link href="/technology/">Technology</Link><Link href="/about/">About</Link></div><div><h3>Resources</h3><a href="https://github.com/rami-aouinti">GitHub projects</a><a href="#main">Back to top ↑</a></div></div></footer></CorporateTheme></body></html>;
}
