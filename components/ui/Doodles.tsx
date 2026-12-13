import type { ReactNode } from 'react';

export function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="highlight">
      <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M7 14Q90 8 169 7T393 2l-4 5 8 2-6 5 7 2-4 4 3 4-3 4Q238 27 97 33L6 39l3-5H2l5-6-5-2 6-4-5-4z" />
        <path fill="none" stroke="currentColor" strokeWidth="2" d="M6 12Q190 2 394 2M26 39Q138 29 386 29"/>
      </svg>
      {children}
    </span>
  );
}

export function WrittenTitle({ children, prefix }: { children: string; prefix?: string }) {
  return (
    <span className="written">
      <span className="writing-line">
        {prefix && `${prefix} `}<Highlight>{children}</Highlight>
      </span>
      <svg className="writing-pencil" viewBox="0 0 44 49" aria-hidden
        stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
        <path fill="#ffdf54" d="M3 46 7 31 29 5l11 10-23 27Z" />
        <path fill="#ff9db3" d="m26 9 4-5q3-3 6-1l5 5q2 2 0 5l-4 5Z" />
        <path fill="#fff0d3" d="M3 46 7 31l5 1 1 5 4 5Z" />
        <path fill="currentColor" d="m3 46 2-7 5 5Z" />
        <path d="m13 34 15-18" strokeWidth="1.8" />
      </svg>
    </span>
  );
}

export function Rays() {
  return (
    <svg className="rays" aria-hidden viewBox="0 0 50 50" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeWidth="5">
      <path d="M6 23Q9 12 12 5m6 25 19-17m-10 29 17-5" />
    </svg>
  );
}

export function Wave() {
  return (
    <svg aria-hidden className="wave" viewBox="0 0 64 64" fill="none"
      stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#ffda44" d="M23 51 10 34q-3-5 2-6 2 0 8 6L9 18q-2-4 1-5 2-1 4 1l13 15L15 10q-2-4 2-5 2-1 4 2l13 18-8-15q-2-4 1-5 3-1 5 2l14 22q-2-14 4-14 3 0 3 4 0 9 2 14 5 21-12 25-12 3-20-7Z" />
      <path d="M46 29q-11 4-8 16M5 41q2 7 10 13M41 5q7 0 12 5M7 53l4 4m41-53 4 2" />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 52 62" fill="#ffda44" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M25 3Q23 24 3 30q18 5 22 29 3-23 23-28Q30 26 25 3Z" />
    </svg>
  );
}

export function LoopArrow() {
  return (
    <svg viewBox="0 0 125 66" fill="none" aria-hidden stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M120 4c-4 21-41 55-58 33-15-19 18-27 17-4C77 67 29 64 6 41m3 21L4 39l25 2"/>
    </svg>
  );
}

export function Folder() {
  return (
    <svg className="folder" aria-hidden viewBox="0 0 64 54" fill="#ffda44" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 46 4 9q0-5 4-5l15-1q3 0 5 3l4 5 20 1q5 0 5 4l-2 29Z" />
      <path fill="#fff" d="M10 34 12 15l36-2 3 15"/>
      <path d="M5 46q4-11 8-22 1-3 5-3l39-1q5 0 4 4l-8 22q-1 4-5 4L8 49q-4 0-3-3Z"/>
    </svg>
  );
}
