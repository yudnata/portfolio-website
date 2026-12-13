'use client';

import { useEffect, useRef } from 'react';
import './clouds.css';

function CloudPuff({ side }: { side: 'left' | 'middle' | 'right' }) {
  return (
    <svg className={`puff ${side}`} viewBox="0 0 420 216">
      <path fill="white" d="M29 120C-4 54 80 17 118 55C148-13 260-9 272 68C315 44 361 82 354 119C416 110 437 184 379 198C331 211 132 203 69 204C-10 204-11 145 29 120Z" />
      <path fill="#dceaff" stroke="none" d="M11 154Q23 191 77 189T360 187Q392 187 405 165Q402 200 352 199L71 201Q12 200 11 154Z" />
      <path d="M118 55q4 6 5 16M272 68l1 9M354 119q-14 1-21 7" />
      <path stroke="#5986df" d="M157 64q12-21 34-23m9-1 5 1m108 127 7-9m5 10 8-10m5 9 4-5" />
    </svg>
  );
}

export default function ContactClouds() {
  const clouds = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = clouds.current!;
    const section = layer.parentElement!;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let nearby = false;

    function draw() {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      // Leave the whole postcard uncovered even when scrolling stops at the footer.
      const finish = Math.min(height * .85, viewport * .64, viewport - 128);
      const start = Math.min(finish * .27, 135);
      const t = Math.max(0, Math.min(1, (viewport - top - start) / Math.max(1, finish - start)));
      layer.hidden = t >= 1;
      layer.style.setProperty('--part', String(t * t * (3 - 2 * t)));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function sync() {
      if (nearby && !reduceMotion.matches) {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        draw();
      } else {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        cancelAnimationFrame(frame);
        frame = 0;
        layer.hidden = true;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      sync();
    }, { rootMargin: '160px 0px' });
    observer.observe(section);
    reduceMotion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      reduceMotion.removeEventListener('change', sync);
      nearby = false;
      sync();
    };
  }, []);

  return (
    <div className="contact-clouds" aria-hidden hidden ref={clouds}>
      <CloudPuff side="middle" />
      <svg className="breeze right" viewBox="0 0 640 375">
        <path fill="white" d="M106 155C98 80 171 41 236 78C269-20 426-6 443 98C502 55 579 98 574 165C657 175 656 295 576 314C488 335 229 326 131 323C-44 328-7 155 106 155Z" />
        <path fill="#e3eeff" stroke="none" d="M15 242C37 311 118 299 167 300Q468 306 556 294Q615 288 629 246Q622 312 538 316Q356 326 116 320Q23 319 15 242Z" />
        <path d="M106 155q19-1 34 7M236 78l9 6M443 98l2 14M574 165q-11-1-19 2" />
        <g transform="translate(-41 -17)">
          <path stroke="#416fe1" d="M267 173q44-4 94-3c51 1 28-52 6-28m-127 48 93-1c51 0 35 45 12 29m34-31 42-2" />
          <path fill="#ffdf54" d="m431 116 8 20 21 6-20 8-5 22-8-21-19-6 18-8z" />
          <path d="m474 107 6-10m2 21 13-5M290 134l4-12 5 12 12 4-11 5-3 12-6-12-10-5z" />
        </g>
      </svg>
      <svg className="dream left" viewBox="0 0 640 375">
        <path fill="white" d="M86 162C61 91 140 41 209 83C251-22 402-9 423 96C486 49 558 107 544 173C647 149 678 314 533 320C390 326 179 327 88 318C-17 307-12 166 86 162Z" />
        <path fill="#dceaff" stroke="none" d="M14 247Q43 296 106 296Q332 302 535 293Q599 290 622 243Q617 313 531 317Q278 327 93 316Q24 311 14 247Z" />
        <path d="M86 162q21-1 32 5M209 83l10 7M423 96l2 12M544 173l-4 11" />
        <path stroke="#5484e9" d="M249 91q14-36 59-43m10-2 9 1M171 235l10-15m4 16 12-17m3 16 7-10m261-83q15-8 31 4" />
        <g transform="translate(10 -20) rotate(-5 340 165)">
          <g fill="currentColor" stroke="none">
            <ellipse cx="303" cy="155" rx="6" ry="10" />
            <ellipse cx="377" cy="155" rx="6" ry="10" />
          </g>
          <path d="M325 170q16 22 31-2" />
          <path stroke="#ff9daa" strokeWidth="9" d="m280 175 15-1m91 1 15-2" />
        </g>
      </svg>
      <CloudPuff side="left" />
      <CloudPuff side="right" />
    </div>
  );
}
