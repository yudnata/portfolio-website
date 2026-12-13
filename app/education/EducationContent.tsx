import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { WrittenTitle } from '@/components/ui/Doodles';
import { Highlights, TimelineEntry } from '@/components/ui/Timeline';
import { educationList } from '@/data';
import { organizationExperience, publication } from '@/data/resume';
import '@/styles/timeline.css';

export default function EducationContent() {
  return (
    <section id="education" aria-labelledby="education-heading" className="container page resume">
      <header className="page-title">
        <h2 id="education-heading"><GraduationCap aria-hidden /> <WrittenTitle>Education</WrittenTitle></h2>
        <p>Academic background, publications, and organization experience</p>
      </header>
      <section aria-labelledby="academic-background-title" className="timeline">
        <h3 id="academic-background-title" className="sr-only">Academic Background</h3>
        {educationList.map((edu) => (
          <TimelineEntry key={edu.id} name={edu.institution} logo={edu.icon}
            period={edu.period} location={edu.location}>
            <h4>{edu.degree}</h4>
            <p>{edu.description}</p>
            {edu.achievements && <Highlights items={edu.achievements} />}
          </TimelineEntry>
        ))}
      </section>
      <section id="publication" aria-labelledby="publication-title">
        <h3 id="publication-title"><WrittenTitle>Publication</WrittenTitle></h3>
        <article className="sheet">
          <p>{publication.role} · {publication.period}</p>
          <h4>{publication.title}</h4>
          <p>{publication.venue}</p>
          <Highlights items={publication.highlights} />
          <a className="text-link" href={publication.url} target="_blank" rel="noopener noreferrer">
            Read on IEEE Xplore <ArrowUpRight aria-hidden />
          </a>
          <small>DOI: {publication.doi}</small>
        </article>
      </section>
      <section id="organizations" aria-labelledby="organizations-title">
        <h3 id="organizations-title"><WrittenTitle>Organization experience</WrittenTitle></h3>
        {organizationExperience.map((experience) => (
          <article key={experience.organization}>
            <p>{experience.period}</p>
            <h4>{experience.organization}</h4>
            <p>{experience.role}</p>
          </article>
        ))}
      </section>
    </section>
  );
}
