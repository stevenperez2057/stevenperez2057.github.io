'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { ProjectImage } from '../src/projects';
import { ProjectPicture } from './project-picture';

function sectionFor(image: ProjectImage) {
  const category = image.category ?? '';
  if (/test|measurement|waveform/i.test(category)) return 'Testing and results';
  if (/firmware/i.test(category)) return 'Firmware';
  if (/dashboard|application|interface/i.test(category)) return 'Software interface';
  if (/prototype|hardware photograph|component photograph/i.test(category)) return 'Prototype and hardware photos';
  if (/schematic|wiring/i.test(category)) return 'Schematics and wiring';
  if (/pcb layout|pcb view/i.test(category)) return 'PCB layout';
  return 'Hardware design';
}

export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const groups = new Map<string, ProjectImage[]>();
  for (const image of images) {
    const section = sectionFor(image);
    const group = groups.get(section);
    if (group) group.push(image);
    else groups.set(section, [image]);
  }
  const orderedImages = [...groups.values()].flat();
  const image = orderedImages[index];
  const move = (step: number) => setIndex(current => (current + step + images.length) % images.length);

  function open(index: number) {
    setIndex(index);
    dialog.current?.showModal();
  }

  return <>
    {[...groups].map(([title, group]) => <div className="engineering-gallery-group" key={title}>
      {groups.size > 1 && <h4>{title}</h4>}
      <div className="engineering-gallery">
        {group.map(item => <ProjectPicture key={item.src} image={item} details onEnlarge={() => open(orderedImages.indexOf(item))} />)}
      </div>
    </div>)}
    <dialog ref={dialog} className="engineering-dialog" aria-label="Enlarged engineering image"
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="engineering-dialog-controls">
        {images.length > 1 && <>
          <button className="button button-secondary" type="button" onClick={() => move(-1)}>Previous image</button>
          <span aria-live="polite">{index + 1} of {images.length}</span>
          <button className="button button-secondary" type="button" onClick={() => move(1)}>Next image</button>
        </>}
        <button className="button button-secondary" type="button" autoFocus onClick={() => dialog.current?.close()}>Close</button>
      </div>
      <figure>
        <Image src={image.src} alt={image.alt} width={1200} height={800} />
        <figcaption>
          {image.caption ?? image.alt} · {image.category && image.category + ' · '}{image.classification}{image.credit && ' · ' + image.credit}
        </figcaption>
      </figure>
      <div className="engineering-dialog-controls">
        <a href={image.fullResolution ?? image.src} target="_blank" rel="noreferrer">Open full-resolution image</a>
        {image.sourceUrl && <a href={image.sourceUrl} target="_blank" rel="noreferrer">Original source</a>}
        {image.license && <span>{image.license}{image.fullResolution && ' · WebP preview'}</span>}
      </div>
    </dialog>
  </>;
}
