import type { ComponentType } from 'react';
import { ButtonLink, DetailList } from './shared';
import { Tags } from './project-cards';
import { ProjectPicture } from './project-picture';
import { ProjectGallery } from './project-gallery';
import type { Project } from '../src/projects';
import IoT from '../content/projects/intelligent-iot-monitoring-system.mdx';
import Controller from '../content/projects/custom-embedded-controller.mdx';
import PCB from '../content/projects/pcb-electronics-development.mdx';
import Automation from '../content/projects/industrial-automation-system.mdx';
import Power from '../content/projects/portable-power-management-system.mdx';

const notes: Record<string,ComponentType> = {
  'intelligent-iot-monitoring-system':IoT,
  'custom-embedded-controller':Controller,
  'pcb-electronics-development':PCB,
  'industrial-automation-system':Automation,
  'portable-power-management-system':Power,
};
export function CaseStudy({project}:{project:Project}) {
  const ImplementationNotes = notes[project.slug];
  return <>
    <div className="case-cover">
      <ProjectPicture image={project.coverImage} details linkFullResolution />
      {project.github && <div className="actions"><ButtonLink href={project.github}>View GitHub Repository</ButtonLink></div>}
    </div>
    <div className="case-grid case-content">
      <article className="prose">
        <h3>Project overview</h3><p>{project.description}</p>
        <h3>Engineering objective</h3><p>{project.objective ?? project.summary}</p>
        <h3>Scope and responsibilities</h3><DetailList items={project.responsibilities} />
        <h3>Technical specifications</h3>
        {!project.features && <DetailList items={project.requirements} />}
        {project.specifications?.length ? <dl>{project.specifications.map(([label,value])=><div key={label}><dt><strong>{label}</strong></dt><dd>{value}</dd></div>)}</dl> : null}
        <h3>System architecture</h3><ol className="architecture" aria-label="System architecture in signal order">{project.architecture.map(node=><li key={node}>{node}</li>)}</ol>
        <h3>Hardware design</h3><p>{project.hardwareArchitecture}</p>
        <h3>Firmware architecture</h3><p>{project.firmwareArchitecture}</p>
        {project.components?.length ? <><h3>Components and technologies</h3><DetailList items={project.components} /><Tags items={project.technologies} /></> : null}
        {project.features?.length ? <><h3>Key functionality</h3><DetailList items={project.features} /></> : null}
        <h3>Implementation details</h3><p>{project.implementation}</p>
        {ImplementationNotes && <div className="mt-4"><ImplementationNotes /></div>}
        {project.challenges && <><h3>Engineering challenges</h3><p>{project.challenges}</p></>}
        {project.gallery.length > 0 && <>
          <h3>Engineering image gallery</h3>
          <ProjectGallery images={project.gallery} />
        </>}
        <h3>Testing and validation</h3><p>{project.testing}</p>
        {project.results && <><h3>Results</h3><p>{project.results}</p></>}
        <h3>Deliverables</h3><DetailList items={project.deliverables} />
        {project.sources?.length ? <><h3>Original sources and attribution</h3>{project.sources.map(source => <div className="project-source" key={source.name}>
          <p><strong>{source.name}</strong> · {source.author}</p>
          <p>License: {source.license}</p>
          {source.note && <p>{source.note}</p>}
          <ul className="detail-list" aria-label="Source files">{source.files.map(file => {
            const parts = file.split('/').map(encodeURIComponent).join('/');
            const href = project.github && source.branch
              ? project.github + (file.endsWith('/') ? '/tree/' : '/blob/') + source.branch + '/' + parts.replace(/\/$/, '')
              : undefined;
            return <li key={file}>{href ? <a href={href}><code>{file}</code></a> : <code>{file}</code>}</li>;
          })}</ul>
          <div className="actions">{source.url && <ButtonLink href={source.url} secondary>Original repository</ButtonLink>}
            {source.documentation && <a href={source.documentation}>Reference documentation</a>}</div>
        </div>)}</> : null}
        {project.modifications && <><h3>Verified modifications and contributions</h3>
          {project.modifications.length ? <DetailList items={project.modifications} /> : <p>Independent implementation changes are unverified.</p>}
        </>}
        {project.snippets?.length ? <><h3>Engineering code</h3>{project.snippets.map(({language,code})=><div key={code}><p className="eyebrow">{language}</p><pre><code>{code}</code></pre></div>)}</> : null}
        {project.documents?.length ? <><h3>Documents and demonstrations</h3><ul className="detail-list">{project.documents.map(doc=><li key={doc.href}><a href={doc.href}>{doc.title}</a></li>)}</ul></> : null}
        {project.videos?.length ? <><h3>Demonstrations</h3>{project.videos.map(video=><figure key={video.src}><video src={video.src} controls preload="metadata">{video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" />}</video><figcaption>{video.title}</figcaption></figure>)}</> : null}
      </article>
      <aside className="case-aside"><div className="panel"><p className="eyebrow">Project evidence</p><p>Status: <strong>{project.implementationStatus ?? project.status}</strong><br />Evidence: <strong>{project.evidenceLevel}</strong></p><Tags items={project.technologies} /></div></aside>
    </div>
  </>;
}
