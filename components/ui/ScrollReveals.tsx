'use client';

import { useEffect } from 'react';
import './reveals.css';

export function observeCards(cards: NodeListOf<HTMLElement>) {
  if (!('IntersectionObserver' in window)) return;

  const enter = new IntersectionObserver((entries) => {
    let order = 0;
    for (const entry of entries) {
      const card = entry.target as HTMLElement;
      if (!entry.isIntersecting || card.hasAttribute('data-entered')) continue;
      card.style.setProperty('--delay', Math.min(order++, 2) * 95 + 'ms');
      card.setAttribute('data-entered', '');
    }
  });

  // Wait until the card is well offscreen before replaying on the way back.
  // Its own entrance transform can briefly cross the edge of the viewport.
  const reset = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) entry.target.removeAttribute('data-entered');
    }
  }, { rootMargin: '90px 0px' });

  cards.forEach((card) => {
    enter.observe(card);
    reset.observe(card);
  });
  return () => {
    enter.disconnect();
    reset.disconnect();
    cards.forEach((card) => {
      card.removeAttribute('data-entered');
      card.style.removeProperty('--delay');
    });
  };
}

export default function ScrollReveals() {
  useEffect(() => observeCards(document.querySelectorAll<HTMLElement>(
    '.polaroid, .bio, .page-title, .entry, .tool-group, .languages, #publication-title, #publication .sheet, #organizations-title, #organizations article, .postcard',
  )), []);
  return null;
}
