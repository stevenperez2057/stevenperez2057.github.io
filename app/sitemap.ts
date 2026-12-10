import type { MetadataRoute } from 'next';
import { siteUrl } from '../src/metadata';
import { allProjects } from '../src/projects';
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? ['/', '/privacy', '/projects', ...allProjects.map(project => '/projects/' + project.slug)]
    .map(path => ({ url: siteUrl + path })) : [];
}
