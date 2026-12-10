import createMDX from '@next/mdx';

const withMDX = createMDX();
export default withMDX({
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  async redirects() {
    const sections = [
      ['/services/:slug?','services'],
      ['/how-i-work','process'],
      ['/about','about'],
      ['/engineering-lab/:slug?','engineering-lab'],
      ['/contact','contact'],
    ];
    return sections.map(([source,section])=>({source,destination:'/#'+section,permanent:false}));
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ] }];
  },
});
