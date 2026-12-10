import { ButtonLink, DetailList, SectionHeading, Timeline } from '../components/shared';
import { ServiceGrid } from '../components/service-grid';
import { ProjectFilters } from '../components/project-filters';
import { ContactSection } from '../components/contact-section';
import { HeroActions } from '../components/reveal';
import { HeroPresentation } from '../components/hero-presentation';
import { Workbench } from '../components/workbench';
import { benefits, site } from '../src/site';
import { allProjects, projects } from '../src/projects';
import { articles } from '../src/lab';
import { homeSummary, pageMetadata } from '../src/metadata';

export const metadata = pageMetadata('Home',homeSummary,'/');

export default async function Home({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const query = await searchParams;
  return <>
    <section id="home" className="hero" tabIndex={-1}>
      <HeroPresentation projects={projects}><div className="hero-copy">
        <p className="eyebrow">Embedded Systems &amp; Electronics Engineer</p>
        <h1><span>Engineering</span>{' '}<span>Intelligent</span>{' '}<span className="hero-headline-accent">Connected Devices.</span></h1>
        <p className="hero-lead">From circuit design and firmware development to fully integrated hardware and connected systems.</p>
        <HeroActions><ButtonLink href="#contact">Discuss Your Project</ButtonLink><ButtonLink href="#projects" secondary>Explore My Projects</ButtonLink></HeroActions>
      </div></HeroPresentation>
    </section>
    <section id="services" className="section wrap" tabIndex={-1}><SectionHeading label="Services" title="Engineering Services" detail="I help businesses, startups and product developers design, develop and integrate embedded systems, firmware and electronic solutions — from technical concept to functional prototype." /><ServiceGrid /></section>
    <section id="projects" className="section band" tabIndex={-1}><div className="wrap">
      <SectionHeading label="Portfolio" title="Featured Projects" detail="Explore project objectives, system architectures and validation plans. Each case study identifies the evidence available." />
      <ProjectFilters projects={projects} legacySlugs={allProjects.map(project => project.slug)} />
      <div className="actions"><ButtonLink href="/projects" secondary>Browse all projects</ButtonLink></div>
    </div></section>
    <section id="advantages" className="section wrap" tabIndex={-1}><SectionHeading label="Collaboration" title="Why Work With Me" /><div className="card-grid benefits">{benefits.map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></section>
    <section id="process" className="section band" tabIndex={-1}><div className="wrap">
      <SectionHeading label="Engagement" title="How I Work" detail="We agree on scope, acceptance criteria and deliverables before development begins." /><Timeline />
      <p className="process-note">Project requirements, estimated cost and delivery milestones are confirmed individually. The proposal sets out commercial terms, dependencies and handover items. If requirements change, we discuss the impact on scope and schedule together.</p>
    </div></section>
    <section id="about" className="section wrap" tabIndex={-1}>
      <SectionHeading label="About" title={site.name} detail={'Independent '+site.role} />
      <div className="detail-grid"><article className="prose about-copy">
        <h3>Engineering for physical products</h3><p>I help businesses and product developers with embedded systems, firmware and electronics integration. My technical interests include connected devices, dependable peripheral interfaces and bringing prototypes up on the bench.</p>
        <h3>How I approach development</h3><p>I work from requirements through interfaces, operating states and failure behavior. I use bench checks and documented acceptance criteria to make integration and handover easier to repeat.</p>
        <h3>Development tools and specialties</h3><DetailList items={['Embedded C/C++, microcontrollers and peripheral interfaces','Schematic capture and PCB layout workflows','Oscilloscopes, logic analysis and serial debugging','Version-controlled source, reproducible builds and validation notes']} />
        <div className="actions"><ButtonLink href={site.github} secondary>View GitHub Profile</ButtonLink><a href={'mailto:'+site.email}>{site.email}</a></div>
      </article><Workbench /></div>
    </section>
    <section id="engineering-lab" className="section band" tabIndex={-1}><div className="wrap">
      <SectionHeading label="Technical articles" title="Engineering Lab" detail="Bench procedures and experiment plans for microcontrollers, firmware, PCB prototypes and communication protocols." />
      <div className="card-grid lab-grid">{articles.map(article=><article className="panel" key={article.slug}>
        <p className="eyebrow">{article.category}</p><h3>{article.title}</h3><p>{article.summary}</p>
        <details><summary className="card-link">Read article<span className="sr-only">: {article.title}</span></summary><div className="lab-article">{article.sections.map(([heading,body])=><section key={heading}><h4>{heading}</h4><p>{body}</p></section>)}</div></details>
      </article>)}</div>
    </div></section>
    <ContactSection query={query} />
  </>;
}
