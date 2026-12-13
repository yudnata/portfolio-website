'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Menu, Send, X } from 'lucide-react';
import { navItems } from '@/data/navigation';

export default function Header() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id));
    let frame = 0;

    function updateSection() {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const marker = Math.max(150, window.innerHeight * .32);
      let current = 'home';
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= marker) current = section.id;
      }
      setActive(atEnd ? 'contact' : current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(updateSection);
    }

    updateSection();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return (
    <header className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          closeMenu();
          toggle.current?.focus();
        }
      }}>
      <div className="container header-row">
        <a href="#home" className="signature" onClick={closeMenu}>
          <Image src="/favicon/star.svg" alt="" width={42} height={42} />
          Yudnata
        </a>
        <button type="button" className="menu-button" ref={toggle}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Main" data-open={open}>
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}
              className={id === 'contact' ? 'button yellow contact-link' : 'nav-link'}
              aria-current={active === id ? 'location' : undefined}>
              {label}
              {id === 'contact' && <Send size={19} aria-hidden />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
