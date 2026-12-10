import { DetailList, SectionHeading } from './shared';
import { site } from '../src/site';

export function ContactSection() {
  return <section id="contact" className="section band" tabIndex={-1}><div className="wrap">
    <SectionHeading label="Get a quote" title="Discuss Your Project" detail="Share what you’re building, where the project stands and what support would help you move forward." />
    <div className="contact-grid">
      <aside className="contact-aside"><h3>{site.name}</h3><p>Independent {site.role}</p><a href={'mailto:'+site.email}>{site.email}</a>
        <h3>Helpful details</h3><DetailList items={['What the device needs to do','Existing hardware, firmware or documentation','Known operating constraints and desired deliverables']} />
        <h3>After you send an inquiry</h3><p>We can confirm requirements and discuss feasibility, milestones and a quote.</p><a href={site.github}>GitHub · stevenperez2057</a>
      </aside>
      <div className="panel">
        <h3>Email your project details</h3>
        <p>Use the link to open a draft in your email app. Include what you’re building, the current stage, and the support you need.</p>
        <div className="actions"><a className="button" href={'mailto:' + site.email}>Email Steven</a></div>
        <p className="form-note"><a href="/privacy/">Privacy notice</a></p>
      </div>
    </div>
  </div></section>;
}
