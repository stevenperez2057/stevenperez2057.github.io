import { PageIntro } from '../../components/shared';
import { pageMetadata } from '../../src/metadata';
import { site } from '../../src/site';

const description = 'How information submitted through the project inquiry form is handled.';
export const metadata = pageMetadata('Privacy',description,'/privacy');
export default function Privacy() {
  return <><PageIntro label="Site information" title="Privacy" description={description} /><article className="wrap section prose">
    <h2>Information collected</h2><p>The form collects your name, email, project details and optional information you provide. The server temporarily processes connection information to limit abusive requests.</p>
    <h2>How it is used</h2><p>Inquiry information is used to respond to your message and assess your project. Resend processes inquiry data to deliver the message to Steven Perez. If Cloudflare Turnstile is configured, Cloudflare processes verification data to help prevent spam.</p>
    <h2>Contact</h2><p>For questions about your inquiry data, email <a href={'mailto:'+site.email}>{site.email}</a>.</p>
  </article></>;
}
