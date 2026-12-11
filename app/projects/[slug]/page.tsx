import { notFound } from 'next/navigation';
import { CaseStudy } from '../../../components/case-study';
import { ButtonLink, PageIntro } from '../../../components/shared';
import { allProjects } from '../../../src/projects';
import { pageMetadata } from '../../../src/metadata';
import { site } from '../../../src/site';

type Page = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

const aliases = new Map([
  ['environmental-monitoring-system', '/projects/intelligent-environmental-monitoring-system/'],
  ['stm32-real-time-task-controller', '/projects/'],
  ['pid-temperature-control-firmware', '/projects/'],
  ['usb-to-uart-communication-board', '/projects/'],
  ['wifi-smart-home-controller', '/projects/'],
  ['plc-traffic-light-controller', '/projects/'],
  ['automatic-water-tank-controller', '/projects/'],
]);

export function generateStaticParams() {
  return [...allProjects.map(({ slug }) => slug), ...aliases.keys()].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Page) {
  const { slug } = await params;
  const project = allProjects.find(item => item.slug === slug);
  if (project) return pageMetadata(project.title, project.summary, '/projects/' + slug);
  const target = aliases.get(slug);
  return target ? { alternates: { canonical: target }, robots: { index: false, follow: true } } : undefined;
}

export default async function ProjectPage({ params }: Page) {
  const { slug } = await params;
  const target = aliases.get(slug);
  if (target) return <>
    <meta httpEquiv="refresh" content={'0; url=' + target} />
    <p className="wrap section"><a href={target}>Continue to the project portfolio</a></p>
  </>;
  const project = allProjects.find(item => item.slug === slug);
  if (!project) notFound();
  const related = allProjects.filter(item => project.relatedProjects.includes(item.slug));

  return <>
    <PageIntro label={project.category} title={project.title} description={project.summary}
      crumbs={[[ 'Projects', '/projects' ], [project.title]]} />
    <section className="section wrap">
      <CaseStudy project={project} />
      <div className="case-dialog-footer">
        <h2>Related projects</h2>
        <div className="actions">
          {related.map(item => <ButtonLink key={item.slug} href={'/projects/' + item.slug} secondary>{item.title}</ButtonLink>)}
          <a className="button" href={'mailto:' + site.email + '?subject=' + encodeURIComponent(project.title + ' inquiry')}>Discuss Your Project</a>
        </div>
      </div>
    </section>
  </>;
}
