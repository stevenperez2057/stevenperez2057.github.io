import Image from 'next/image';

export function Workbench() {
  return <figure>
    <div className="hero-image"><Image src="/images/homepage/reference-workbench.jpg" alt="PCB layout on a monitor beside a digital oscilloscope, multimeter and connected circuit boards" width={1440} height={1091} style={{ objectPosition: 'right bottom' }} sizes="(max-width: 767px) 95vw, 610px" /></div>
    <figcaption className="photo-credit">Reference photo by <a href="https://unsplash.com/photos/a-couple-of-electronic-devices-sitting-on-top-of-a-table-Ky0B3cBJGKo">Axel Richter</a>, <a href="https://unsplash.com/license">Unsplash License</a>. Cropped and resized for display.</figcaption>
  </figure>;
}
