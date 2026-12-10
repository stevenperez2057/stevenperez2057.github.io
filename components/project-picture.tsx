'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ProjectImage } from '../src/projects';

export function ProjectPicture({ image }: { image: ProjectImage }) {
  const [failed, setFailed] = useState<string>();
  return <figure className="project-image">
    {failed === image.src
      ? <div className="project-image-fallback" role="img" aria-label={image.alt}>Image unavailable</div>
      : <Image src={image.src} alt={image.alt} width={480} height={320}
        sizes="(max-width: 767px) 95vw, (max-width: 1023px) 50vw, 400px" onError={() => setFailed(image.src)} />}
    <figcaption>{image.classification}{image.credit && <> · {image.credit}</>}</figcaption>
  </figure>;
}
