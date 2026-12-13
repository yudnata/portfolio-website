'use client';

import { useEffect } from 'react';
import './reveals.css';

let skipUntil = 0;

function finishReveals() {
  document.querySelectorAll('[data-entered]').forEach(card => card.removeAttribute('data-entered'));
}

export function observeCards(cards: NodeListOf<HTMLElement>) {
  if (!('IntersectionObserver' in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const enter = new IntersectionObserver((entries) => {
    if (reduced.matches || performance.now() < skipUntil) return;
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      // Start just outside the viewport. Never hide something already on screen.
      const bounds = entry.boundingClientRect;
      if (bounds.top < window.innerHeight && bounds.bottom > 0) continue;
      const card = entry.target as HTMLElement;
      enter.unobserve(card);
      card.style.setProperty('--delay', Math.min(order++, 2) * 55 + 'ms');
      card.setAttribute('data-entered', '');
    }
  }, { rootMargin: '40px 0px' });

  cards.forEach(card => enter.observe(card));
  return () => {
    enter.disconnect();
    cards.forEach((card) => {
      card.removeAttribute('data-entered');
      card.style.removeProperty('--delay');
    });
  };
}

export default function ScrollReveals() {
  useEffect(() => {
    const stop = observeCards(document.querySelectorAll<HTMLElement>(
      '.polaroid, .bio, .page-title, .entry, .tool-group, .languages, #publication-title, #publication .sheet, #organizations-title, #organizations article, .postcard',
    ));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let previousY = window.scrollY;
    let previousTime = performance.now();

    function trackSpeed() {
      const now = performance.now();
      const distance = Math.abs(window.scrollY - previousY);
      const dt = Math.max(8, Math.min(now - previousTime, 64));
      previousTime = now;
      previousY = window.scrollY;
      // Finish pending entrances once per fling, including long jumps from the menu.
      if (distance / dt < 2.1) return;
      if (now >= skipUntil) finishReveals();
      skipUntil = now + 150;
    }

    window.addEventListener('scroll', trackSpeed, { passive: true });
    reduced.addEventListener('change', finishReveals);
    return () => {
      stop?.();
      skipUntil = 0;
      reduced.removeEventListener('change', finishReveals);
      window.removeEventListener('scroll', trackSpeed);
    };
  }, []);
  return null;
}
