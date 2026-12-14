
import type { MetadataRoute } from 'next';
import { siteUrl } from '../src/metadata';
import { allProjects } from '../src/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = [
    '/',
    '/privacy/',
    '/projects/',
    ...allProjects.map(
      project => `/projects/${project.slug}/`
    ),
  ];

  return paths.map(path => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
