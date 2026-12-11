import Link from 'next/link';
import type { Project } from '../src/projects';
import { ProjectPicture } from './project-picture';

export function Tags({items}:{items:string[]}) {
  return <ul className="tags" aria-label="Technologies">{items.map(item=><li key={item}>{item}</li>)}</ul>;
}

export function ProjectGrid({projects}:{projects:Project[]}) {
  return <div className="card-grid project-grid">{projects.map(project=><article className="project-card" key={project.slug}>
    <ProjectPicture image={project.coverImage} />
    <div className="project-copy"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.summary}</p>
      <Tags items={project.technologies} />
      <div className="actions">
        <Link className="button button-secondary" href={'/projects/' + project.slug}>View Project<span className="sr-only">: {project.title}</span></Link>
        {project.github && <a href={project.github} aria-label={'GitHub repository: ' + project.title}>GitHub</a>}
      </div>
    </div>
  </article>)}</div>;
}
