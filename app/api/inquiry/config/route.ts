import { inquiryConfig } from '../../../../src/inquiry';

export function GET() {
  const {available,siteKey} = inquiryConfig();
  return Response.json({available,siteKey:available ? siteKey : undefined},{headers:{'cache-control':'no-store'}});
}
