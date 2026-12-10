import { site } from './site.ts';
import { allProjects } from './projects.ts';
import { inquiryFields, inquirySchema } from './inquiry-schema.ts';

const reply = (status:number,message:string) => ({status,message});
const fallback = 'You can send your project details to ' + site.email + '.';
export const unavailable = () => reply(503,'The inquiry form is currently unavailable. ' + fallback);

export function inquiryConfig(env:Record<string,string|undefined> = process.env) {
  const key = env.RESEND_API_KEY?.trim();
  const from = env.INQUIRY_FROM?.trim();
  const siteKey = env.TURNSTILE_SITE_KEY?.trim();
  const secret = env.TURNSTILE_SECRET_KEY?.trim();
  return {key,from,siteKey,secret,available:Boolean(key && from && Boolean(siteKey) === Boolean(secret))};
}

export async function submitInquiry(data:unknown,config = inquiryConfig(),request = fetch) {
  if (data && typeof data === 'object' && 'website' in data && data.website) return reply(400,'Unable to verify this submission.');
  const parsed = inquirySchema.safeParse(data);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const label = inquiryFields.find(([key])=>key===issue.path[0])?.[1];
    return reply(400,label ? 'Check the ' + label.toLowerCase() + ' field. ' + issue.message : 'Enter valid project details.');
  }
  const input = parsed.data;
  if (!config.available) return unavailable();

  if (config.secret) {
    if (!input.token) return reply(400,'Complete the spam verification.');
    try {
      const verification = await request('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
        method:'POST',body:new URLSearchParams({secret:config.secret,response:input.token}),
        signal:AbortSignal.timeout(7000),
      });
      const result = await verification.json();
      if (!verification.ok || !result.success || result.action !== 'inquiry') return reply(400,'Verification expired or failed. Please try again.');
    } catch {
      return reply(502,'Verification is temporarily unavailable. ' + fallback);
    }
  }

  const related = allProjects.find(project=>project.slug===input.project);
  const body = inquiryFields.map(([key,label])=>label + ': ' + (input[key] || '(not provided)'));
  if (related) body.push('Related portfolio project: ' + related.title);
  try {
    const response = await request('https://api.resend.com/emails',{
      method:'POST',
      headers:{Authorization:'Bearer ' + config.key,'Content-Type':'application/json'},
      body:JSON.stringify({
        from:config.from,to:[site.email],reply_to:input.email,
        subject:'New engineering inquiry: ' + input.category,text:body.join('\n\n'),
      }),
      signal:AbortSignal.timeout(9000),
    });
    if (response.ok) return reply(200,'Your inquiry was sent. Steven will follow up using the email address you provided.');
    console.error('Inquiry email provider returned HTTP ' + response.status);
  } catch {
    console.error('Inquiry email provider was unavailable.');
  }
  return reply(502,'The email provider could not confirm your inquiry. ' + fallback);
}
