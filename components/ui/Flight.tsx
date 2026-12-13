'use client';

import { useEffect, useId, useRef } from 'react';
import { Sparkle } from './Doodles';
import './flight.css';

export default function Flight() {
  const id = useId();
  const container = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const mask = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = container.current!;
    const route = path.current!;
    const reveal = mask.current!;
    const aircraft = plane.current!;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let length = 0;
    let scale = 1;
    let frame = 0;

    function draw() {
      frame = 0;
      const bounds = svg.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const center = bounds.top + bounds.height / 2;
      // If the route is already visible at page load, it still starts at the left.
      const start = Math.min(center + window.scrollY, window.innerHeight - bounds.height / 4);
      const finish = Math.min(150, window.innerHeight * .22);
      const progress = reduceMotion.matches ? 0 :
        Math.max(0, Math.min(1, (start - center) / Math.max(1, start - finish)));
      const tailRoom = 65 * scale;
      const distance = tailRoom + (length - tailRoom) * progress;
      const point = route.getPointAtLength(distance);
      const before = route.getPointAtLength(distance - 2);
      const after = route.getPointAtLength(distance + 2);
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
      aircraft.setAttribute('transform', `translate(${point.x},${point.y}) rotate(${angle}) scale(${scale})`);
      reveal.style.strokeDashoffset = String(length - distance);
    }

    // Keep the loop round and the plane in proportion on narrow boards.
    function layout() {
      const w = svg.clientWidth;
      const h = svg.clientHeight;
      if (!w || !h) return;
      const x = w * .45;
      const y = h * .49;
      const r = Math.min(h * .22, w * .078);
      scale = Math.min(1, w / 600 + .2);
      const d = `M 0 ${h * .6}
        C ${w * .19} ${h * .28},${x - r * 1.6} ${y + r * 1.55},${x} ${y}
        c ${2.4*r} ${-2*r},${-1.6*r} ${-2*r},0 0
        C ${x + r * 1.6} ${y + 1.55*r},${w*.76} ${h*.08},${w - 48*scale} ${h*.4}`;
      route.setAttribute('d', d);
      reveal.setAttribute('d', d);
      length = route.getTotalLength();
      reveal.style.strokeDasharray = String(length);
      draw();
    }

    function schedule() {
      if (!frame && length) frame = requestAnimationFrame(draw);
    }

    const observer = new ResizeObserver(layout);
    observer.observe(svg);
    layout();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduceMotion.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduceMotion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div className="container flight" aria-hidden>
      <Sparkle className="glint" />
      <svg className="flight-board" ref={container} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <mask id={id} x="0" y="0" width="100%" height="100%" maskUnits="userSpaceOnUse">
            <path ref={mask} stroke="white" strokeWidth="8" />
          </mask>
        </defs>
        <path ref={path} strokeWidth="2.3" strokeDasharray="5 10" mask={`url(#${id})`} />
        <g ref={plane} strokeWidth="3.2">
          <path fill="#9fbfff" d="M-32-23 41 0-31 24l9-20Z" />
          <path fill="white" d="m-32-23 73 23-64-3-12 13 3-15Z" />
          <path fill="#416eed" d="M-35 10-23-3 41 0-19 6Z" />
          <path d="m-45-10-12-4m14 28-8 5" stroke="#315ce6"/>
        </g>
      </svg>
      <svg className="cloud" viewBox="0 0 110 55" fill="#dfeaff" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path d="M7 46C-1 33 9 19 26 24 36-6 79-2 78 23 94 20 107 33 101 46Q52 49 7 46Z" />
        <path fill="white" stroke="none" d="M8 41Q5 24 27 26C41-4 72 4 77 24Q96 26 97 40Z" />
      </svg>
    </div>
  );
}
