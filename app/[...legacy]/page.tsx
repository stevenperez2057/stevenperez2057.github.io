import { notFound } from 'next/navigation';
import { articles } from '../../src/lab';
import { services } from '../../src/services';

const routes = new Map([
  ['services', '/#services'],
  ...services.map(({ slug }): [string, string] => ['services/' + slug, '/#services']),
  ['how-i-work', '/#process'],
  ['about', '/#about'],
  ['engineering-lab', '/#engineering-lab'],
  ...articles.map(({ slug }): [string, string] => ['engineering-lab/' + slug, '/#engineering-lab']),
  ['contact', '/#contact'],
]);

export const dynamicParams = false;

export function generateStaticParams() {
  return [...routes.keys()].map(path => ({ legacy: path.split('/') }));
}

export default async function LegacyPage({ params }: { params: Promise<{ legacy: string[] }> }) {
  const { legacy } = await params;
  const target = routes.get(legacy.join('/'));
  if (!target) notFound();
  return <>
    <meta httpEquiv="refresh" content={'0; url=' + target} />
    <p className="wrap section"><a href={target}>Continue to the portfolio section</a></p>
  </>;
}
