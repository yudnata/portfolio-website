// Keep a drawing in sync with the scroll position, even across jumps and reversals.
export function followScroll(
  element: Element,
  measure: () => number,
  paint: (progress: number) => void,
  layout?: () => void,
) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let progress = 0;
  let lastTime = 0;
  let nearby = false;

  function update(time: number) {
    frame = 0;
    const target = Math.max(0, Math.min(1, measure()));
    const gap = target - progress;
    const elapsed = Math.max(1, time - lastTime);
    lastTime = time;
    // Large jumps (navigation, restored scroll position) should settle immediately.
    if (Math.abs(gap) < .001 || Math.abs(gap) > .4 || elapsed > 150) {
      progress = target;
    } else {
      progress += gap * (1 - Math.exp(-elapsed / 60));
      frame = requestAnimationFrame(update);
    }
    paint(progress);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener('scroll', schedule);
    if (!nearby) return;
    layout?.();
    progress = reduced.matches ? 0 : Math.max(0, Math.min(1, measure()));
    paint(progress);
    if (!reduced.matches) window.addEventListener('scroll', schedule, { passive: true });
  }

  const visibility = new IntersectionObserver(entries => {
    nearby = entries[entries.length - 1].isIntersecting;
    refresh();
  }, { rootMargin: '240px 0px' });
  const size = new ResizeObserver(refresh);
  visibility.observe(element);
  size.observe(element);
  window.addEventListener('resize', refresh);
  reduced.addEventListener('change', refresh);
  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    size.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', refresh);
    reduced.removeEventListener('change', refresh);
  };
}
