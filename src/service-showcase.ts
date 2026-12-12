import type { Project, ProjectImage } from './projects';
import { services } from './services';

export interface FrameImage extends ProjectImage {
  position?: string;
  caption?: string;
}

export interface FrameVideo {
  src: string;
  title: string;
  captions?: string;
}

export interface ShowcaseFrame {
  id: string;
  serviceId: string;
  projectId: string;
  title: string;
  description: string;
  technologies: string[];
  layout: 'single' | 'split' | 'split-wide' | 'gallery' | 'diagram' | 'dashboard';
  images: FrameImage[];
  video?: FrameVideo;
  durationMs: number;
  caseStudyUrl?: string;
}

const accents: Record<string, string> = {
  'embedded-systems':'#8ad6ff', 'firmware-development':'#a5c8ff', 'pcb-electronics':'#87e3c0',
  'iot-development':'#8de2e9', 'industrial-automation':'#ffd39a', 'power-electronics':'#c7c9ff',
};

export const defaultFrameDuration = 4000;

export function createServiceShowcase(projects: Project[], assetExists: (path: string) => boolean) {
  return services.map(service => {
    const frames: (ShowcaseFrame & { order: number })[] = projects.filter(project => project.enabled !== false)
      .flatMap(project => (project.presentationFrames ?? []).flatMap(slide => {
        const serviceId = slide.homepageServiceId ?? project.serviceId;
        if (serviceId !== service.slug || slide.homepageOrder === undefined || !assetExists(slide.image.src)) return [];
        return [{
          order: slide.homepageOrder,
          id: service.slug + ':' + project.slug + ':' + slide.id,
          serviceId: service.slug,
          projectId: project.slug,
          title: slide.title ?? project.title,
          description: slide.description ?? project.summary,
          technologies: slide.technologies ?? project.technologies,
          layout: 'single' as const,
          images: [slide.image],
          durationMs: slide.durationMs && slide.durationMs > 0 ? slide.durationMs : defaultFrameDuration,
          caseStudyUrl: '/projects/' + project.slug,
        }];
      })).sort((first, second) => first.order - second.order);
    return {
      id: service.slug, label: service.category, title: service.title, description: service.summary,
      accent: accents[service.slug] ?? '#8ad6ff', frames,
    };
  });
}

export type ServiceShowcase = ReturnType<typeof createServiceShowcase>;
