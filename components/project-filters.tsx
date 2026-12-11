'use client';

import { useEffect, useState } from 'react';
import { ProjectGrid } from './project-cards';
import type { Project } from '../src/projects';
import { caseStudyHashPrefix } from '../src/project-presentation';
import { services } from '../src/services';

const pageSize = 12;

export function ProjectFilters({ projects, legacySlugs }: { projects: Project[]; legacySlugs?: string[] }) {
  const [category, setCategory] = useState('');
  const [visible, setVisible] = useState(pageSize);
  const filtered = category ? projects.filter(project => project.serviceId === category) : projects;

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
    <form className="filters" onSubmit={event => event.preventDefault()} onReset={() => { setCategory(''); setVisible(pageSize); }}>
      <label>Category<select name="category" value={category} onChange={event => { setCategory(event.target.value); setVisible(pageSize); }}>
        <option value="">All Projects</option>
        {services.map(({ slug, category: label }) => <option key={slug} value={slug}>{label}</option>)}
      </select></label>
      <button className="button button-secondary" type="reset">Clear filters</button>
      <p aria-live="polite">{category
        ? filtered.length + ' of ' + projects.length + ' projects'
        : projects.length + (projects.length === 1 ? ' project' : ' projects')}</p>
    </form>
    {filtered.length ? <ProjectGrid projects={filtered.slice(0, visible)} /> : <p>No projects match these filters.</p>}
    {visible < filtered.length && <div className="actions">
      <button className="button button-secondary" type="button" onClick={() => setVisible(count => count + pageSize)}>Load more projects</button>
    </div>}
  </>;
}
