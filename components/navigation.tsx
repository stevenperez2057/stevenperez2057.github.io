'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ComponentProps } from 'react';

type NavigationItem = [string,string];

export function Navigation({items,mobile = false}:{items:NavigationItem[];mobile?:boolean}) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [active,setActive] = useState('home');

  useEffect(()=>{
    if (pathname !== '/') return;
    const header = document.querySelector('.site-header');
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
    const links = new Set(items.map(([id])=>id));
    let frame = 0;
    function update() {
      const offset = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      let visible = 'home';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > offset) break;
        visible = section.id;
      }
      setActive(links.has(visible) ? visible : '');
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    };
  },[items,pathname]);

  function close() {
    if (menu.current) menu.current.open = false;
  }
  const href = (id:string)=>pathname === '/' ? '#'+id : '/#'+id;
  const links = items.map(([id,label])=><a key={id} href={href(id)}
    aria-current={pathname==='/' && active===id ? 'location' : undefined}
    onClick={mobile ? close : undefined}>{label}</a>);
  if (!mobile) return <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>;
  return <details className="mobile-nav" ref={menu} onKeyDown={event=>{
    if (event.key !== 'Escape' || !menu.current?.open) return;
    close();
    menu.current.querySelector('summary')?.focus();
  }}>
    <summary>Menu</summary><nav aria-label="Mobile navigation">{links}<a className="button" href={href('contact')} onClick={close}>Get a Quote</a></nav>
  </details>;
}

export function SectionLink({section,...props}:{section:string} & Omit<ComponentProps<'a'>,'href'>) {
  const pathname = usePathname();
  return <a {...props} href={(pathname === '/' ? '#' : '/#')+section} />;
}
