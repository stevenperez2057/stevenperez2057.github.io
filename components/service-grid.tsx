import { Cpu, CodeXml, CircuitBoard, Wifi, MonitorCog, Zap } from 'lucide-react';
import { services } from '../src/services';
import { projects } from '../src/projects';
import { DetailList } from './shared';
import { site } from '../src/site';

const icons = {chip:Cpu,code:CodeXml,board:CircuitBoard,wifi:Wifi,automation:MonitorCog,power:Zap};

export function ServiceGrid() {
  return <div className="card-grid">{services.map(service=>{
    const Icon = icons[service.icon as keyof typeof icons];
    const related = projects.filter(project=>project.serviceId === service.slug);
    return <article className="service-card" key={service.slug}>
      <span className="service-icon"><Icon aria-hidden /></span><h3>{service.title}</h3><p>{service.summary}</p>
      <h4>Technical capabilities</h4><DetailList items={service.capabilities} />
      <h4>Potential deliverables</h4><DetailList items={service.deliverables} />
      <details className="service-details"><summary className="card-link">Service details<span className="sr-only"> for {service.title}</span></summary>
        <h4>Problems I can help solve</h4><DetailList items={service.problems} />
        <h4>Typical project requirements</h4><DetailList items={service.requirements} />
        <h4>Typical use cases</h4><DetailList items={service.uses} />
        <h4>Engineering approach</h4><p>{service.approach}</p>
        <h4>Frequently asked questions</h4>{service.faq.map(([question,answer])=><details className="faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        <h4>Related projects</h4><ul className="detail-list">{related.map(project => <li key={project.slug}><a href={'/projects/' + project.slug}>{project.title}</a></li>)}</ul>
        <div className="actions"><a href="/projects/">Explore the projects</a><a className="button" href={'mailto:' + site.email + '?subject=' + encodeURIComponent(service.category + ' inquiry')}>Get a Quote</a></div>
      </details>
    </article>;
  })}</div>;
}
