import Image from 'next/image';

export function Workbench() {
  return <figure>
    <div className="hero-image"><Image src="/images/homepage/reference-workbench.jpg" alt="Electronics workbench with an oscilloscope, soldering tools and component drawers" width={1440} height={960} sizes="(max-width: 767px) 95vw, 610px" /></div>
    <figcaption className="photo-credit">Reference photo by <a href="https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg">Windell Oskay</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Resized and cropped.</figcaption>
  </figure>;
}
