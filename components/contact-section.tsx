import { InquiryForm } from './inquiry-form';
import { DetailList, SectionHeading } from './shared';
import { inquiryConfig } from '../src/inquiry';
import { allProjects } from '../src/projects';
import { categories, site } from '../src/site';

export function ContactSection({query}:{query:Record<string,string|string[]|undefined>}) {
  const project = allProjects.find(entry=>entry.slug===query.project);
  const projectCategory = project?.category === 'IoT Devices' ? 'IoT' : project?.category;
  const category = typeof query.category === 'string' && categories.includes(query.category) ? query.category : projectCategory;
  const {available,siteKey} = inquiryConfig();

  return <section id="contact" className="section band" tabIndex={-1}><div className="wrap">
    <SectionHeading label="Get a quote" title="Discuss Your Project" detail="Share what you’re building, where the project stands and what support would help you move forward." />
    <div className="contact-grid">
      <aside className="contact-aside"><h3>{site.name}</h3><p>Independent {site.role}</p><a href={'mailto:'+site.email}>{site.email}</a>
        <h3>Helpful details</h3><DetailList items={['What the device needs to do','Existing hardware, firmware or documentation','Known operating constraints and desired deliverables']} />
        <h3>After you send an inquiry</h3><p>We can confirm requirements and discuss feasibility, milestones and a quote.</p><a href={site.github}>GitHub · stevenperez2057</a>
      </aside>
      <InquiryForm available={available} siteKey={available ? siteKey : undefined} category={category} project={project && {slug:project.slug,title:project.title}} />
    </div>
  </div></section>;
}
