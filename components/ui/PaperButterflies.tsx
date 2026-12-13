'use client';

import { useEffect, useRef } from 'react';
import './butterflies.css';

function Wing() {
  return (
    <svg className="paper-wing" viewBox="0 0 60 104" stroke="currentColor" strokeWidth="3.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path fill="var(--paper-fold)" d="M1 55 29 49l15 25-22 22L7 82Z" />
      <path fill="var(--paper-light)" d="M2 57 42 74 22 94Z" strokeWidth="2.2" />
      <path fill="var(--paper-color)" d="M1 47 30 17 57 6 51 46 27 61 1 64Z" />
      <path fill="var(--paper-light)" d="M3 47 31 18 54 9 3 59Z" stroke="none" />
      <path fill="var(--paper-fold)" d="M2 62 50 45 27 60Z" strokeWidth="2" />
      <path fill="none" d="M2 61 56 7M2 61l49-16" strokeWidth="2.2" />
      <path fill="#fff" d="m54 11-2 14-8-4Z" stroke="none" />
    </svg>
  );
}

function Butterfly() {
  return (
    <div className="paper-butterfly">
      <svg className="butterfly-trail" viewBox="0 0 88 82" fill="none" strokeLinecap="round">
        <path d="M44 4 C20 34 65 44 35 78" stroke="#687a9e" strokeDasharray="2 10" strokeWidth="2.6" />
        <path d="M61 22q0 9 8 10-8 2-8 10-2-9-9-10 8-2 9-10Z" fill="var(--marker)" stroke="currentColor" strokeWidth="2" />
        <circle cx="23" cy="53" r="3.5" fill="var(--paper-color)" />
      </svg>
      <div className="butterfly-body">
        <Wing />
        <Wing />
        <svg className="butterfly-spine" viewBox="0 0 120 104" fill="currentColor">
          <path d="M60 46Q58 29 46 25m14 21q1-15 14-21" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="46" cy="25" r="3.6" />
          <circle cx="74" cy="25" r="3.6" />
          <path d="M60 79Q48 41 60 40q12 1 0 39" />
        </svg>
      </div>
    </div>
  );
}

export default function PaperButterflies() {
  const sky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = sky.current!;
    const section = layer.parentElement!;
    const butterflies = layer.querySelectorAll<HTMLElement>('.paper-butterfly');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = matchMedia('(max-width: 900px)');
    let lastScroll = 0;
    let frame = 0;
    let entryTimer = 0;
    let previousTime = 0;
    let elapsed = 0;
    let progress = 0;
    let target = 0;
    let distance = 1;

    function draw(time: number) {
      const dt = Math.max(0, Math.min(time - previousTime, 50));
      previousTime = time;
      elapsed += dt;
      progress += (target - progress) * (1 - Math.exp(-dt / 200));

      // Ease out the last wingbeat so the paper always settles open.
      const lift = Math.min(1, (target - progress) * 90);
      butterflies.forEach((butterfly, index) => {
        // Offset the second butterfly so the pair never fly in lockstep.
        const t = (progress - index * .18) % 1;
        const wave = t * Math.PI * 3.5 + index;
        const side = index ? -1 : 1;
        const beat = Math.sin(elapsed * Math.PI / (index ? 435 : 530)) ** 2;
        butterfly.style.setProperty('--flap', String(beat * lift));
        butterfly.style.setProperty('--sway', String(Math.sin(wave) * side));
        butterfly.style.setProperty('--turn', String(Math.cos(wave) * side));
        butterfly.style.setProperty('--rise', (108 - t * 116) + '%');
      });

      if (target - progress > .0005) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
        layer.removeAttribute('data-flying');
      }
    }

    function move() {
      // Count distance in both directions to keep flying upward on reversal.
      const delta = Math.abs(window.scrollY - lastScroll) / distance;
      // Limit the distance still to fly, so a fling can't queue several laps.
      target = Math.min(target + delta, progress + .32);
      lastScroll = window.scrollY;
      if (!frame) {
        previousTime = performance.now();
        elapsed = 0;
        layer.setAttribute('data-flying', '');
        frame = requestAnimationFrame(draw);
      }
    }

    function layout() {
      const bounds = section.getBoundingClientRect();
      layer.style.setProperty('--gutter', bounds.left + 'px');
      // With only one butterfly, keep it in view for the full pass down the timeline.
      distance = Math.max(1, bounds.height + layer.clientHeight) * (narrow.matches ? 1.5 : 1);
    }

    function stop() {
      window.clearTimeout(entryTimer);
      window.removeEventListener('scroll', move);
      cancelAnimationFrame(frame);
      frame = 0;
      layer.removeAttribute('data-flying');
      layer.removeAttribute('data-visible');
    }

    function start() {
      layout();
      lastScroll = window.scrollY;
      progress = 0;
      target = narrow.matches ? .32 : .21;
      layer.setAttribute('data-visible', '');
      window.addEventListener('scroll', move, { passive: true });
      move();
    }

    const observer = new IntersectionObserver(entries => {
      stop();
      // Don't flash the fixed layer while passing through the section.
      if (entries[entries.length - 1].isIntersecting && !reduced.matches) {
        entryTimer = window.setTimeout(start, 140);
      }
    }, { rootMargin: '-96px 0px -80px' });

    function updateMotion() {
      observer.disconnect();
      stop();
      if (!reduced.matches) observer.observe(section);
    }

    const resize = new ResizeObserver(layout);
    resize.observe(section);
    resize.observe(layer);
    reduced.addEventListener('change', updateMotion);
    updateMotion();
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', updateMotion);
      stop();
    };
  }, []);

  return (
    <div ref={sky} className="butterflies" aria-hidden>
      <Butterfly />
      <Butterfly />
    </div>
  );
}
