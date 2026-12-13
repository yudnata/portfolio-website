'use client';

import { useEffect } from 'react';
import './reveals.css';
import './shine.css';

// Long timeline entries can span several mobile screens. Reveal their contents
// where they are read, independently of the card's entrance.
const details = [
  '.entry-heading', '.entry .when', '.sheet h4', '.sheet p', '.sheet .highlights li',
  '.entry .tags', '#organizations article > *', '.actions', '.text-link', '.filters', '.slider-controls',
].join(', ');

export function observeCards(elements: NodeListOf<HTMLElement>) {
  if (!('IntersectionObserver' in window)) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pending = new Set<HTMLElement>();
  const header = document.querySelector('.site-header');
  const clouds = document.querySelector('.scroll-clouds .dream');
  let frame = 0;
  let lastY = window.scrollY;
  let lastTime = performance.now();
  let fastUntil = 0;

  function schedule() {
    if (pending.size && !frame) frame = requestAnimationFrame(reveal);
  }

  function reveal() {
    frame = 0;
    // A fling postpones the entrance. Don't lose the card we finally land on.
    if (performance.now() < fastUntil) {
      schedule();
      return;
    }

    const top = header?.getBoundingClientRect().bottom ?? 0;
    const bottom = Math.min(window.innerHeight, clouds?.getBoundingClientRect().top ?? window.innerHeight);
    const visible = Array.from(pending).filter(element => {
      const box = element.getBoundingClientRect();
      return box.bottom > top && box.top < bottom - Math.min(20, box.height / 2);
    });

    let order = 0;
    let detailOrder = 0;
    for (const element of visible) {
      pending.delete(element);
      // The title can be far below the start of its card, especially on phones.
      if (element.classList.contains('written')) {
        element.dataset.pen = 'writing';
      } else if (element.matches(details)) {
        element.style.setProperty('--detail-delay', Math.min(detailOrder++, 4) * 70 + 'ms');
        element.dataset.detail = 'visible';
      } else {
        element.removeAttribute('data-ready');
        element.style.setProperty('--delay', Math.min(order++, 2) * 65 + 'ms');
        element.setAttribute('data-entered', '');
      }
    }
  }

  function onScroll() {
    const now = performance.now();
    const distance = Math.abs(window.scrollY - lastY);
    const dt = Math.max(8, Math.min(now - lastTime, 64));
    if (distance / dt > 2.1) fastUntil = now + 115;
    lastTime = now;
    lastY = window.scrollY;
    schedule();
  }

  // Rearm only well outside the screen so a small reversal can't replay an entrance.
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        pending.add(element);
      } else {
        pending.delete(element);
        if (element.classList.contains('written')) {
          element.dataset.pen = 'ready';
        } else if (element.matches(details)) {
          element.dataset.detail = 'ready';
        } else {
          element.removeAttribute('data-entered');
          element.setAttribute('data-ready', '');
        }
      }
    }
    schedule();
  }, { rootMargin: '120px 0px' });

  function reset() {
    observer.disconnect();
    pending.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    elements.forEach(element => {
      element.removeAttribute('data-entered');
      element.removeAttribute('data-ready');
      element.removeAttribute('data-pen');
      element.removeAttribute('data-detail');
      element.style.removeProperty('--delay');
      element.style.removeProperty('--detail-delay');
    });
  }

  function sync() {
    reset();
    if (!reduced.matches) elements.forEach(element => observer.observe(element));
  }

  sync();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', sync);
  return () => {
    reset();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', schedule);
    reduced.removeEventListener('change', sync);
  };
}

export default function ScrollReveals() {
  useEffect(() => observeCards(document.querySelectorAll<HTMLElement>(
    '.written, .polaroid, .bio, .page-title, .entry, .tool-group, .languages, #publication-title, #publication .sheet, #organizations-title, #organizations article, .postcard, ' + details,
  )), []);
  return null;
}
