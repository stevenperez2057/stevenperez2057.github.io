'use client';

import { useEffect, useState } from 'react';
import { ProjectGrid } from './project-cards';
import type { Project } from '../src/projects';
import { caseStudyHashPrefix } from '../src/project-presentation';
import { services } from '../src/services';

export function ProjectFilters({ projects, legacySlugs }: { projects: Project[]; legacySlugs?: string[] }) {
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const statuses = [...new Set(projects.map(project => project.implementationStatus ?? project.status))];
  const filtered = projects.filter(project =>
    (!category || project.serviceId === category) && (!status || (project.implementationStatus ?? project.status) === status));

  useEffect(() => {
    if (!legacySlugs) return;
    function openLegacyCaseStudy() {
      if (!location.hash.startsWith(caseStudyHashPrefix)) return;
      const slug = location.hash.slice(caseStudyHashPrefix.length);
      if (legacySlugs?.includes(slug)) location.replace('/projects/' + slug);
    }
    openLegacyCaseStudy();
    window.addEventListener('hashchange', openLegacyCaseStudy);
    return () => window.removeEventListener('hashchange', openLegacyCaseStudy);
  }, [legacySlugs]);

  return <>
    <form className="filters" onSubmit={event => event.preventDefault()} onReset={() => { setCategory(''); setStatus(''); }}>
      <label>Category<select name="category" value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">All Projects</option>
        {services.map(({ slug, category: label }) => <option key={slug} value={slug}>{label}</option>)}
      </select></label>
      <label>Status<select name="status" value={status} onChange={event => setStatus(event.target.value)}>
        <option value="">All statuses</option>
        {statuses.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <button className="button button-secondary" type="reset">Clear filters</button>
      <p aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
    </form>
    {filtered.length ? <ProjectGrid projects={filtered} /> : <p>No projects match these filters.</p>}
  </>;
}
