import type { MetadataRoute } from 'next';
import { siteUrl } from '../src/metadata';
export default function robots(): MetadataRoute.Robots {
  return siteUrl ? {rules:{userAgent:'*',allow:'/',disallow:'/api/'},sitemap:siteUrl+'/sitemap.xml'} : {rules:{userAgent:'*',disallow:'/'}};
}
