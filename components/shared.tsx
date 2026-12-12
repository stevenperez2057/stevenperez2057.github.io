import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { site, steps } from '../src/site.ts';
import { Navigation, SectionLink } from './navigation';

const navigation: [string,string][] = [
  ['home','Home'], ['services','Services'], ['projects','Projects'], ['process','Process'], ['about','About'], ['contact','Contact'],
];

export function ButtonLink({ href, children, secondary = false }: {href:string; children:ReactNode; secondary?:boolean}) {
  const className = secondary ? 'button button-secondary' : 'button';
  return href.startsWith('#') ? <a href={href} className={className}>{children}</a> : <Link href={href} className={className}>{children}</Link>;
}

function Brand() {
  return <SectionLink className="brand" section="home" aria-label="Steven Perez home">
    <Image className="profile-avatar" src={site.avatar} alt="" width={36} height={36} />
    {site.name}
  </SectionLink>;
}

export function Header() {
  return <header className="site-header"><div className="wrap header-inner">
    <Brand />
    <Navigation items={navigation} />
    <div className="header-cta"><SectionLink className="button" section="contact">Get a Quote</SectionLink></div>
    <Navigation items={navigation} mobile />
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div><Brand /><p>{site.role}<br />Independent freelancer</p></div>
      <nav aria-label="Footer navigation">{navigation.map(([id,label])=><SectionLink key={id} section={id}>{label}</SectionLink>)}</nav>
      <nav aria-label="Resources"><SectionLink section="engineering-lab">Engineering Lab</SectionLink><SectionLink section="advantages">Why Work With Me</SectionLink><Link href={site.github}>GitHub</Link></nav>
      <a className="footer-email" href={'mailto:'+site.email}>{site.email}</a>
    </div>
    <div className="footer-base"><span>© {new Date().getUTCFullYear()} {site.name}</span><Link href="/privacy">Privacy</Link></div>
  </div></footer>;
}

type Crumb = [string,string?];
export function PageIntro({label,title,description,crumbs = [[title]]}:{label:string;title:string;description:string;crumbs?:Crumb[]}) {
  return <section className="page-intro"><div className="wrap">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map(([name,href])=><span className="inline-flex items-baseline gap-2.5" key={name}><span aria-hidden>/</span>{href ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}</span>)}</nav>
    <p className="eyebrow">{label}</p><h1>{title}</h1><p className="lead">{description}</p>
  </div></section>;
}

export function SectionHeading({label,title,detail}:{label:string;title:string;detail?:string}) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{detail && <p className="lead">{detail}</p>}</div>;
}

export function DetailList({items}:{items:string[]}) {
  return <ul className="detail-list">{items.map(item=><li key={item}>{item}</li>)}</ul>;
}

export function Timeline({items = steps}:{items?:string[][]}) {
  return <ol className="timeline">{items.map(([title,body],index)=><li key={title}><span className="timeline-step" aria-hidden>{index+1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>;
}
