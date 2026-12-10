import { submitInquiry } from '../../../src/inquiry';

const requests = new Map<string,number>();
const windowLength = 15 * 60 * 1000;
let nextWindow = Date.now() + windowLength;
let totalRequests = 0;

function allowInquiry(address:string) {
  const now = Date.now();
  if (now >= nextWindow) {
    requests.clear();
    totalRequests = 0;
    nextWindow = now + windowLength;
  }
  if (totalRequests >= 90) return false;
  const count = requests.get(address) ?? 0;
  if (count >= 10) return false;
  requests.set(address,count+1);
  totalRequests++;
  return true;
}

const reply = (status:number,message:string,headers:Record<string,string>={}) =>
  Response.json({message},{status,headers:{'cache-control':'no-store',...headers}});

export async function POST(request:Request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || url.host;
  const expectedOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : url.protocol + '//' + host;
  if (request.headers.get('origin') !== expectedOrigin || request.headers.get('sec-fetch-site') === 'cross-site') {
    return reply(403,'Submit inquiries from the contact page.');
  }
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return reply(415,'Open the contact page or send your inquiry by email.');
  }
  const limit = 24_000;
  if (Number(request.headers.get('content-length')) > limit) return reply(413,'The inquiry is too large.');
  const address = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() : undefined;
  if (!allowInquiry(address || 'shared')) return reply(429,'Too many attempts. Try again later or send your inquiry by email.',{
    'Retry-After':String(Math.max(1,Math.ceil((nextWindow-Date.now())/1000))),
  });
  const reader = request.body?.getReader();
  if (!reader) return reply(400,'Enter your project details.');
  const chunks:Uint8Array[] = [];
  let length = 0;
  let data:unknown;
  try {
    while (true) {
      const {done,value} = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) {
        await reader.cancel();
        return reply(413,'The inquiry is too large.');
      }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks,length).toString('utf8'));
  } catch {
    return reply(400,'The inquiry could not be read.');
  } finally {
    reader.releaseLock();
  }
  const result = await submitInquiry(data);
  return reply(result.status,result.message);
}
