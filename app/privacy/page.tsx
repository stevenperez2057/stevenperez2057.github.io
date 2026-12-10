import { PageIntro } from '../../components/shared';
import { pageMetadata } from '../../src/metadata';
import { site } from '../../src/site';

const description = 'How project inquiries sent by email are handled.';
export const metadata = pageMetadata('Privacy',description,'/privacy');
export default function Privacy() {
  return <><PageIntro label="Site information" title="Privacy" description={description} /><article className="wrap section prose">
    <h2>Information you share</h2><p>The contact link opens your email app. Your message contains your email address and the details you choose to send.</p>
    <h2>How it is used</h2><p>Steven uses the information in your email to respond and assess your project.</p>
    <h2>Contact</h2><p>For questions about your inquiry data, email <a href={'mailto:'+site.email}>{site.email}</a>.</p>
  </article></>;
}
