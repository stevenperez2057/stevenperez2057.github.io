'use client';

import { AnimatePresence, motion, useIsPresent } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Image, { getImageProps } from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import type { FrameVideo, ServiceShowcase, ShowcaseFrame } from '../src/service-showcase';

const imageSizes = '(max-width: 959px) 93vw, (max-width: 1536px) 56vw, 870px';
const wideSplitImageSizes = [
  '(max-width: 959px) 73vw, (max-width: 1536px) 44vw, 680px',
  '(max-width: 959px) 21vw, (max-width: 1536px) 13vw, 195px',
];
const motionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const reducedMotionFromBrowser = () => window.matchMedia(motionQuery).matches;
const reducedMotionOnServer = () => true;

function SlideProgress({ duration, running, onComplete }: { duration: number; running: boolean; onComplete: () => void }) {
  const remaining = useRef(duration);

  useEffect(() => {
    if (!running) return;
    const started = performance.now();
    const timer = window.setTimeout(onComplete, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [running, onComplete]);

  return <div className="project-showcase-progress" aria-hidden="true">
    <span style={{ animationDuration: duration + 'ms', animationPlayState: running ? 'running' : 'paused' }} />
  </div>;
}

function ShowcaseVideo({ video, running, onError }: { video: FrameVideo; running: boolean; onError: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !running) return;
    void element.play().catch(() => {});
    return () => element.pause();
  }, [running]);

  return <video ref={ref} src={video.src} aria-label={video.title} onError={onError} muted playsInline controls preload="metadata">
    {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
  </video>;
}

function ShowcaseSlide({ frame, service, running, reducedMotion, onMediaError }: {
  frame: ShowcaseFrame;
  service: ServiceShowcase[number];
  running: boolean;
  reducedMotion: boolean;
  onMediaError: (src: string) => void;
}) {
  const present = useIsPresent();
  const video = frame.video;
  const count = frame.layout === 'gallery' ? 3 : ['split', 'split-wide'].includes(frame.layout) ? 2 : 1;
  const visibleImages = frame.images.slice(0, count);
  const reportError = (src: string) => { if (present) onMediaError(src); };

  return <motion.div className="project-showcase-scene" data-frame={frame.id} data-project={frame.projectId}
    data-layout={frame.layout}
    aria-hidden={!present} inert={!present}
    initial={reducedMotion ? false : { opacity: 0, x: 14 }}
    animate={{ opacity: 1, x: 0 }}
    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
    transition={{ duration: reducedMotion ? 0 : 0.7, ease: 'easeInOut' }}>
    <div className="project-showcase-media" data-image-count={video ? 1 : visibleImages.length}>
      {video ? <ShowcaseVideo video={video} running={running && present} onError={() => reportError(video.src)} />
        : visibleImages.map((image, index) => <figure key={image.src} className="project-showcase-image">
          <Image src={image.src} alt={image.alt} fill
            sizes={visibleImages.length === 1 ? imageSizes : frame.layout === 'split-wide' ? wideSplitImageSizes[index] : '33vw'}
            loading="eager" style={{ objectFit: image.fit, objectPosition: image.position }} onError={() => reportError(image.src)} />
          <figcaption>
            <strong>{image.classification}</strong>
            {image.credit && <span>{image.credit}</span>}
            {image.caption && <span>{image.caption}</span>}
          </figcaption>
        </figure>)}
    </div>
    <div className="project-showcase-copy">
      <div className="project-showcase-heading">
        <p className="project-showcase-phase" title={service.description}>{service.title}</p>
        <h2>{frame.title}</h2>
      </div>
      {frame.description && <p className="project-showcase-description">{frame.description}</p>}
      {frame.technologies.length > 0 && <ul className="project-showcase-details">
        {frame.technologies.map((technology, index) => <li key={technology}
          style={{ '--detail-delay': Math.min(index, 5) * 55 + 100 + 'ms' } as CSSProperties}>{technology}</li>)}
      </ul>}
    </div>
  </motion.div>;
}

export function ProjectPresentation({ services, presenter, children }: { services: ServiceShowcase; presenter: ReactNode; children: ReactNode }) {
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, reducedMotionFromBrowser, reducedMotionOnServer);
  const [selection, setSelection] = useState({ id: '', revision: 0 });
  const [playPreference, setPlayPreference] = useState<boolean>();
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const frames = useMemo(() => services.flatMap(service => service.frames
    .filter(frame => frame.layout !== 'split-wide' || !frame.images[0] || !failed.has(frame.images[0].src))
    .map(frame => ({
      ...frame,
      images: frame.images.filter(image => !failed.has(image.src)),
      video: frame.video && !failed.has(frame.video.src) ? frame.video : undefined,
    })).filter(frame => frame.images.length || frame.video)), [services, failed]);
  const index = Math.max(0, frames.findIndex(frame => frame.id === selection.id));
  const frame = frames[index];
  const service = services.find(item => item.id === frame?.serviceId);
  const playing = playPreference ?? !reducedMotion;
  const running = playing && frames.length > 1;

  const select = useCallback((id: string) => setSelection(current => ({ id, revision: current.revision + 1 })), []);
  const next = useCallback(() => {
    if (frames.length > 1) select(frames[(index + 1) % frames.length].id);
  }, [frames, index, select]);

  function rejectMedia(src: string) {
    setFailed(current => current.has(src) ? current : new Set([...current, src]));
    if (!frame) return;
    const primaryFailed = frame.layout === 'split-wide' && frame.images[0]?.src === src;
    if (!primaryFailed && (frame.images.some(image => image.src !== src) || (frame.video && frame.video.src !== src))) return;
    const fallback = [...frames.slice(index + 1), ...frames.slice(0, index)].find(candidate =>
      candidate.images.some(image => image.src !== src) || (candidate.video && candidate.video.src !== src)
    );
    if (fallback) select(fallback.id);
  }

  const upcomingFrame = running ? frames[(index + 1) % frames.length] : undefined;
  const upcoming = upcomingFrame?.images[0];
  const upcomingSizes = upcomingFrame?.layout === 'split-wide' && upcomingFrame.images.length > 1 ? wideSplitImageSizes[0] : imageSizes;
  useEffect(() => {
    if (!upcoming) return;
    const { props } = getImageProps({ src: upcoming.src, alt: '', width: 960, height: 540, sizes: upcomingSizes });
    const image = new window.Image();
    image.fetchPriority = 'low';
    image.sizes = props.sizes ?? upcomingSizes;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
  }, [upcoming, upcomingSizes]);

  return <>
    <div className="wrap hero-grid">
      {children}
      <div className={presenter ? 'hero-presentation with-engineer' : 'hero-presentation'}>
        <div className="hero-monitor">
          <div className="hero-monitor-frame">
            <section id="service-showcase-screen" className="project-showcase" aria-label="Engineering service showcase"
              data-running={running} data-service={service?.id}
              style={{ '--showcase-accent': service?.accent ?? '#8ad6ff' } as CSSProperties}>
              <div className="project-showcase-stage" aria-live={running ? 'off' : 'polite'}>
                {frame && service ? <AnimatePresence initial={false}>
                  <ShowcaseSlide key={frame.id} frame={frame} service={service} running={running}
                    reducedMotion={reducedMotion} onMediaError={rejectMedia} />
                </AnimatePresence> : <p className="project-showcase-empty">Project media is currently unavailable.</p>}
              </div>
              {frame && <SlideProgress key={frame.id + ':' + selection.revision + ':' + frame.durationMs}
                duration={frame.durationMs} running={running} onComplete={next} />}
              <div className="project-showcase-footer">
                <div className="project-showcase-controls" role="group" aria-label="Presentation controls">
                  <button type="button" disabled={frames.length < 2} aria-label="Previous slide"
                    onClick={() => select(frames[(index - 1 + frames.length) % frames.length].id)}><ChevronLeft aria-hidden="true" /></button>
                  <button type="button" disabled={frames.length < 2} aria-label={playing ? 'Pause presentation' : 'Play presentation'}
                    onClick={() => setPlayPreference(!playing)}>
                    {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                  </button>
                  <button type="button" disabled={frames.length < 2} onClick={next} aria-label="Next slide"><ChevronRight aria-hidden="true" /></button>
                </div>
                <p className="project-showcase-status">{service?.label}</p>
                {frame?.caseStudyUrl && <a className="project-showcase-link" href={frame.caseStudyUrl}
                  aria-label={'Open case study: ' + frame.title}>
                  Case study <ArrowUpRight aria-hidden="true" />
                </a>}
              </div>
            </section>
          </div>
          <div className="hero-monitor-stand" aria-hidden="true" />
        </div>
        {presenter}
      </div>
    </div>
    <nav className="wrap specialties" aria-label="Select an engineering service">
      <ul>{services.map((item, index) => {
        const firstFrame = frames.find(candidate => candidate.serviceId === item.id);
        return <li key={item.id}>
          <button type="button" aria-controls="service-showcase-screen" aria-pressed={item.id === service?.id} disabled={!firstFrame}
            onClick={() => {
              if (!firstFrame) return;
              select(firstFrame.id);
              if (!reducedMotion) setPlayPreference(true);
            }}>
            <span className="specialty-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span>{item.label}</span>
          </button>
        </li>;
      })}</ul>
    </nav>
  </>;
}
