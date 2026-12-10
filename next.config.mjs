import createMDX from '@next/mdx';

const withMDX = createMDX();
export default withMDX({
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  output: 'export',
  trailingSlash: true,
  basePath: '',
  images: { unoptimized: true },
});
