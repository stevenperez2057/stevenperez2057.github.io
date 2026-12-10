import type { Metadata } from 'next';
import { site } from './site.ts';

export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin
  : process.env.NODE_ENV === 'production' ? 'https://stevenperez2057.github.io' : '';
export const homeSummary = 'Independent embedded systems, firmware and electronics engineering for businesses and product developers.';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const displayedTitle = path === '/' ? site.name + ' | ' + site.role : title + ' | ' + site.name;
  return {
    title: displayedTitle,
    description,
    alternates: siteUrl ? { canonical: siteUrl + path } : undefined,
    openGraph: {
      title: displayedTitle,
      description,
      type: 'website',
      siteName: site.name,
      ...(siteUrl ? {url:siteUrl+path, images:[{url:siteUrl+'/images/homepage/reference-workbench.jpg',alt:'Reference photograph of an electronics workbench'}]} : {}),
    },
    robots: siteUrl ? undefined : {index:false,follow:false},
  };
}
