import { statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import type { ReactNode } from 'react';
import { createServiceShowcase } from '../src/service-showcase';
import type { Project } from '../src/projects';
import { EngineerPresenter } from './engineer-presenter';
import { ProjectPresentation } from './project-presentation';

const engineerPath = '/images/engineer.png';

function publicAssetExists(path: string) {
  if (!path.startsWith('/') || path.startsWith('//') || /[\\?#]/.test(path)) return false;
  const root = resolve(process.cwd(), 'public');
  const file = resolve(root, '.' + path);
  if (!file.startsWith(root + sep)) return false;
  try {
    const info = statSync(file, { throwIfNoEntry: false });
    return !!info?.isFile() && info.size > 0;
  } catch {
    return false;
  }
}

export function HeroPresentation({ projects, children }: { projects: Project[]; children: ReactNode }) {
  const presenter = publicAssetExists(engineerPath) ? <EngineerPresenter src={engineerPath} /> : null;
  return <ProjectPresentation services={createServiceShowcase(projects, publicAssetExists)} presenter={presenter}>
    {children}
  </ProjectPresentation>;
}
