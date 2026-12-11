import { PageIntro } from '../../components/shared';
import { ProjectFilters } from '../../components/project-filters';
import { projects } from '../../src/projects';
import { pageMetadata } from '../../src/metadata';

export const metadata = pageMetadata('Engineering Projects', 'Browse reference projects across six engineering disciplines.', '/projects');

export default function ProjectsPage() {
  return <>
    <PageIntro label="Portfolio" title="Engineering Projects" description="Browse engineering case studies with technical galleries, source attribution, and documented implementation status." />
    <section className="section wrap" aria-label="Browse engineering projects"><ProjectFilters projects={projects} /></section>
  </>;
}
