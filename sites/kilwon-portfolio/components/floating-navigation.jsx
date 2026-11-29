'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { floatingLinks, sectionAtPosition } from '../content/navigation.mjs';

export default function FloatingNavigation() {
  const pathname = usePathname();
  const [active, setActive] = useState('main');

  useEffect(() => {
    if (pathname !== '/') {
      setActive(pathname.startsWith('/projects') ? 'catalog' : null);
      return;
    }
    const sections = floatingLinks.flatMap(link => {
      const element = document.getElementById(link.id);
      return element ? [{ id: link.id, element }] : [];
    });
    let frame = 0;
    function update() {
      frame = 0;
      setActive(sectionAtPosition(
        sections.map(section => ({ id: section.id, top: section.element.getBoundingClientRect().top })),
        window.innerHeight * 0.3,
      ));
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return <nav className="floating-nav" aria-label="페이지 빠른 이동">
    <ul>{floatingLinks.map(link => <li key={link.id}>
      <Link href={link.href} aria-current={active === link.id ? (link.id === 'catalog' ? 'page' : 'location') : undefined}
        onClick={() => setActive(link.id)}>{link.label}</Link>
    </li>)}</ul>
  </nav>;
}
