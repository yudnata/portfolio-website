import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { Highlight, LoopArrow, Rays, Wave } from '@/components/ui/Doodles';
import SocialLinks from '@/components/ui/SocialLinks';
import { profile } from '@/data/resume';
import portrait from '@/public/assets/yudhi-doodle.webp';
import './home.css';

// Pen strokes follow the letter shapes of the name in Shantell Sans.
// The mask scales with the text, including when the viewport changes.
const signatureStrokes = [
  'M5 24 22 47 41 24 Q20 44 16 68',
  'M50 39 C39 72 80 82 75 39',
  'M120 46 C90 23 80 68 104 67 Q124 67 122 21 Q116 62 126 68',
  'M141 21 140 67 Q164 13 168 61 L173 68',
  'M188 68 188 41 188 22',
  'M230 68 Q239 17 251 25 C263 28 254 57 268 68 L263 50 225 55',
  'M311 46 C281 23 271 68 295 67 Q315 67 313 21 Q307 62 317 68',
  'M332 68 332 41 332 22',
  'M351 39 350 67 Q373 14 378 60 L383 68',
  'M418 44 C407 22 379 68 402 67 Q418 69 420 43 L433 68',
  'M444 24 Q439 76 464 66 L454 61 443 41 463 38',
  'M498 44 C487 22 459 68 482 67 Q498 69 500 43 L513 68',
];

function Signature() {
  return (
    <span className="name">
      <svg className="stroke-mask" width="0" height="0" aria-hidden>
        <mask id="signature-ink" maskContentUnits="objectBoundingBox">
          <g transform="scale(0.001942 0.010753)" fill="none" stroke="white" strokeWidth="18"
            strokeLinecap="round" strokeLinejoin="round">
            {signatureStrokes.map((stroke, index) => (
              <path key={stroke} d={stroke} pathLength="1"
                style={{ animationDelay: `${160 + index * 88 + (index >= 5 ? 64 : 0)}ms` }} />
            ))}
          </g>
        </mask>
      </svg>
      <Highlight><span className="name-ink">Yudhi Adinata</span></Highlight>
      <Rays />
    </span>
  );
}

export default function HomeContent() {
  return (
    <section id="home" className="container intro" aria-labelledby="intro-heading">
      <div className="intro-copy">
        <h1 id="intro-heading">
          <span className="hello">Hi, I’m <Wave /></span>
          <Signature />
        </h1>
        <p className="role">{profile.title}</p>
        <p className="intro-text">
          Based in <strong>Bali, Indonesia.</strong> I build web and Flutter apps,
          scalable APIs, and production deployments.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">View projects <ArrowRight aria-hidden /></a>
          <a className="button" href="/assets/resume.pdf" download><Download aria-hidden /> Download CV</a>
        </div>
        <SocialLinks />
      </div>
      <figure className="hero-art">
        <Image src={portrait} alt="Yudhi smiling behind his laptop with a coffee and a tiny plant"
          sizes="(max-width: 760px) 90vw, (max-width: 1280px) 46vw, 580px" quality={100} preload />
        <figcaption>That’s me! <LoopArrow /></figcaption>
        <svg className="bolt" aria-hidden viewBox="0 0 58 75" fill="#ffda44" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
          <path d="M30 4 4 43l20-1-8 29 37-44-21 3 14-26Z"/>
        </svg>
        <svg className="code" aria-hidden viewBox="0 0 95 61" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 14 6 30l20 15M56 5 39 55m31-41 19 15-19 17" />
        </svg>
      </figure>
    </section>
  );
}
