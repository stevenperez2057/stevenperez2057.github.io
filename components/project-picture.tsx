'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ProjectImage } from '../src/projects';

export function ProjectPicture({ image, details, onEnlarge, linkFullResolution }: {
  image: ProjectImage;
  details?: boolean;
  onEnlarge?: () => void;
  linkFullResolution?: boolean;
}) {
  const [failed, setFailed] = useState<string>();
  const coverLabel = image.classification === 'AI-generated concept imagery' || image.classification === 'Illustrative technical imagery'
    ? image.classification
    : image.category?.includes('render') ? image.category : undefined;
  const picture = failed === image.src
      ? <div className="project-image-fallback" role="img" aria-label={image.alt}>Image unavailable</div>
      : <Image src={image.src} alt={image.alt} width={640} height={400}
        sizes="(max-width: 767px) 95vw, (max-width: 1023px) 50vw, 400px" style={{ objectFit: details ? 'contain' : image.fit, objectPosition: image.position }} onError={() => setFailed(image.src)} />;
  return <figure className={details ? 'project-image engineering-image' : 'project-image'}>
    {onEnlarge
      ? <button type="button" onClick={onEnlarge} aria-label={'Enlarge ' + image.alt}>{picture}</button>
      : linkFullResolution
        ? <a href={image.fullResolution ?? image.src} target="_blank" rel="noreferrer" aria-label={'Open full resolution: ' + image.alt}>{picture}</a>
        : picture}
    {details ? <figcaption>
      <strong>{image.caption ?? image.alt}</strong><br />
      {image.category && <>{image.category} · </>}{image.classification}{image.credit && <> · {image.credit}</>}
    </figcaption> : coverLabel && <figcaption>{coverLabel}</figcaption>}
  </figure>;
}
