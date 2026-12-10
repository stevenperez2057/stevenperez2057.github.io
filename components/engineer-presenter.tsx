import Image from 'next/image';

export function EngineerPresenter({ src }: { src: string }) {
  return <div className="hero-engineer">
    <Image
      src={src}
      alt="Embedded systems engineer gesturing toward the presentation"
      fill
      sizes="(max-width: 767px) 18vw, (max-width: 1500px) 11vw, 150px"
      preload
    />
  </div>;
}
