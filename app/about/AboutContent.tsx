import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Download, GraduationCap, MapPin } from 'lucide-react';
import { Rays, Sparkle, WrittenTitle } from '@/components/ui/Doodles';
import { profile } from '@/data/resume';
import portrait from '@/public/assets/me.png';
import './about.css';

export default function AboutContent() {
  return (
    <section id="about" aria-labelledby="about-heading" className="container page about">
      <figure className="polaroid">
        <Image src={portrait} alt={`Portrait of ${profile.name}`} sizes="(max-width: 760px) 280px, 380px" />
        <figcaption>Yudhi Adinata</figcaption>
        <Sparkle className="shine" />
        <Rays />
      </figure>
      <div className="bio">
        <h2 id="about-heading"><WrittenTitle prefix="A bit about">myself</WrittenTitle></h2>
        <p>
          I’m <strong>{profile.name}</strong>, a Full-Stack and Mobile Developer based in Bali.
          I study Information Technology at <strong>Udayana University</strong> with a GPA of 3.82/4.00.
        </p>
        <p>
          I build web and Flutter apps and handle backend APIs and deployments.
          I work part-time at <strong>Viskal</strong> and freelance with <strong>PLEY</strong>.
          My <a className="inline-link" href="#publication">research</a> focuses on RAG-based campus assistants.
        </p>
        <dl className="personal-details">
          <div><dt><MapPin aria-hidden /> Location</dt><dd>{profile.location}</dd></div>
          <div><dt><GraduationCap aria-hidden /> Education</dt><dd>Udayana University</dd></div>
          <div>
            <dt>Website</dt>
            <dd><a href={profile.website} target="_blank" rel="noopener noreferrer">yudnata.tech <ArrowUpRight size={18} aria-hidden /></a></dd>
          </div>
        </dl>
        <div className="actions">
          <a href="#experience" className="button primary">View work experience <ArrowRight aria-hidden /></a>
          <a href="/assets/resume.pdf" className="button" download><Download aria-hidden /> Download CV</a>
        </div>
      </div>
    </section>
  );
}
