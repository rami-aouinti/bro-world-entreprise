import type { Metadata } from 'next';
import './globals.scss';
export const metadata: Metadata = { metadataBase: new URL('https://bro-world.de'), title: 'Bro World | Digital solutions', description: 'Explore the Bro World software ecosystem: commerce, customer experience and connected platforms.' };
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}
