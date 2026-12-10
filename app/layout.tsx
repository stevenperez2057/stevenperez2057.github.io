import type { ReactNode } from 'react';
import { Footer, Header } from '../components/shared';
import { site } from '../src/site';
import { siteUrl } from '../src/metadata';
import './globals.css';

export default function RootLayout({children}:{children:ReactNode}) {
  const schema = { '@context':'https://schema.org','@type':'Person',name:site.name,jobTitle:site.role,email:'mailto:'+site.email,sameAs:[site.github],...(siteUrl && {url:siteUrl}) };
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <a className="skip" href="#content">Skip to content</a>
    <Header /><main id="content">{children}</main><Footer />
  </body></html>;
}
