import { notFound } from 'next/navigation';
import { CaseStudy } from '../../../components/case-study';
import { ButtonLink, PageIntro } from '../../../components/shared';
import { allProjects } from '../../../src/projects';
import { pageMetadata } from '../../../src/metadata';
import { site } from '../../../src/site';

type Page = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Page) {
  const { slug } = await params;
  const project = allProjects.find(item => item.slug === slug);
  return project && pageMetadata(project.title, project.summary, '/projects/' + slug);
}

export default async function ProjectPage({ params }: Page) {
  const { slug } = await params;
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
