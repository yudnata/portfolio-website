'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Maximize2, X } from 'lucide-react';
import { observeCards } from './ScrollReveals';
import TechnologyList from './TechnologyList';
import type { Project } from '@/types';
import './gallery.css';

export default function ProjectGallery({ items }: { items: Project[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 0, count: 1 });
  const { first, count } = range;
  const last = items.length - count;
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const project = index !== null ? items[index] : null;

  useEffect(() => {
    const list = rail.current!;
    const clearReveals = observeCards(list.querySelectorAll<HTMLElement>('.project-card'));
    function syncSlides() {
      const start = list.children[0] as HTMLElement;
      const next = list.children[1] as HTMLElement | undefined;
      if (!start) return;
      const step = next ? next.offsetLeft - start.offsetLeft : start.offsetWidth;
      if (!step) return;
      const count = Math.min(items.length, Math.round(list.clientWidth / step));
      const first = Math.max(0, Math.min(items.length - count, Math.round(list.scrollLeft / step)));
      setRange((range) => range.first === first && range.count === count ? range : { first, count });
    }
    const observer = new ResizeObserver(syncSlides);
    observer.observe(list);
    list.addEventListener('scroll', syncSlides, { passive: true });
    syncSlides();
    return () => {
      clearReveals?.();
      observer.disconnect();
      list.removeEventListener('scroll', syncSlides);
    };
  }, [items.length]);

  function slideTo(i: number) {
    const list = rail.current;
    if (!list) return;
    const card = list.children[Math.min(last, Math.max(0, i))] as HTMLElement;
    list.scrollTo({ left: card.offsetLeft - (list.children[0] as HTMLElement).offsetLeft });
  }

  function showProject(i: number) {
    const modal = dialog.current;
    if (!modal) return;
    setIndex((i + items.length) % items.length);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  return (
    <>
      <div ref={rail} className="gallery" role="region" aria-roledescription="carousel"
        aria-label="Project previews"
        onKeyDown={(event) => {
          const focused = Array.from(event.currentTarget.children).indexOf(event.target as Element);
          if (focused < 0) return;
          const targets: Record<string, number> = {
            ArrowRight: focused + 1, ArrowLeft: focused - 1, Home: 0, End: items.length - 1,
          };
          if (!(event.key in targets)) return;
          event.preventDefault();
          const target = Math.max(0, Math.min(items.length - 1, targets[event.key]));
          (event.currentTarget.children[target] as HTMLElement).focus({ preventScroll: true });
          if (target < first) slideTo(target);
          if (target >= first + count) slideTo(target - count + 1);
        }}>
        {items.map((item, i) => (
          <button type="button" className="project-card" key={item.id}
            aria-label={`More about ${item.title}`} aria-haspopup="dialog" onClick={() => showProject(i)}>
            <span className="preview">
              <Image src={item.image} alt="" fill draggable={false}
                sizes="(min-width: 1001px) 360px, (min-width: 701px) 43vw, 90vw" />
            </span>
            <span className="project-caption">
              <span className="project-name">{item.title}</span>
              <ArrowUpRight size={23} aria-hidden />
              <span className="project-subtitle">{item.subtitle}</span>
            </span>
          </button>
        ))}
      </div>
      {last > 0 && (
        <div className="slider-controls">
          <button type="button" className="button" aria-label="Previous slide"
            onClick={() => slideTo(first === 0 ? last : first - 1)}><ArrowLeft /></button>
          <span className="slide-count" aria-live="polite" aria-atomic="true">
            {first + 1}{count > 1 && '–' + (first + count)} / {items.length}
          </span>
          <div className="slide-progress" aria-hidden>
            <span style={{ width: (count / items.length) * 100 + '%', left: (first / items.length) * 100 + '%' }} />
          </div>
          <button type="button" className="button yellow" aria-label="Next slide"
            onClick={() => slideTo(first === last ? 0 : first + 1)}><ArrowRight /></button>
        </div>
      )}
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title"
        onClose={() => setIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (index === null || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'ArrowRight') showProject(index + 1);
          if (event.key === 'ArrowLeft') showProject(index - 1);
        }}>
        <div>
          <div className="dialog-bar">
            {items.length > 1 && index !== null && (
              <div className="browse">
                <button type="button" aria-label="Previous project" onClick={() => showProject(index - 1)}><ArrowLeft /></button>
                <span>{index + 1} / {items.length}</span>
                <button type="button" aria-label="Next project" onClick={() => showProject(index + 1)}><ArrowRight /></button>
              </div>
            )}
            <button type="button" aria-label="Close project details" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          {project && (
            <article key={project.id} aria-live="polite">
              <div className="project-type">{project.category} · {project.status}</div>
              <h2 id="project-title">{project.title}</h2>
              <p className="dialog-subtitle">{project.subtitle}</p>
              <a className="screenshot" href={project.image} target="_blank" rel="noopener noreferrer"
                aria-label={`Open full-size screenshot of ${project.title}`}>
                <Image src={project.image} fill sizes="(max-width: 760px) 90vw, 680px"
                  quality={100} alt={`${project.title} screenshot`} />
                <Maximize2 aria-hidden />
              </a>
              {project.imageNote && <small>{project.imageNote}</small>}
              <p>{project.description}</p>
              <TechnologyList items={project.technologies} />
              <div className="actions">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button primary">
                    <CodeXml aria-hidden /> View repository
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button">
                    Open live project <ArrowUpRight aria-hidden />
                  </a>
                )}
              </div>
            </article>
          )}
        </div>
      </dialog>
    </>
  );
}
