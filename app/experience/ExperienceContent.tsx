import { BriefcaseBusiness } from 'lucide-react';
import PaperButterflies from '@/components/ui/PaperButterflies';
import TechnologyList from '@/components/ui/TechnologyList';
import { WrittenTitle } from '@/components/ui/Doodles';
import { Highlights, TimelineEntry } from '@/components/ui/Timeline';
import { workExperience } from '@/data/resume';
import '@/styles/timeline.css';

export default function ExperienceContent() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="container page resume">
      <header className="page-title">
        <h2 id="experience-heading"><BriefcaseBusiness aria-hidden /> <WrittenTitle>Experience</WrittenTitle></h2>
        <p>Building internal business systems, web platforms, and mobile apps.</p>
      </header>
      <section id="work" className="timeline" aria-labelledby="work-title">
        <h3 id="work-title" className="sr-only">Work Experience</h3>
        <PaperButterflies />
        {workExperience.map((job) => (
          <TimelineEntry key={job.id} name={job.company} logo={job.logo} website={job.website}
            period={job.period} location={`${job.location}, Indonesia`} current={job.current}>
            {job.roles.map((role) => (
              <section key={role.type} className="role-details">
                <h4>{role.title} <span>{role.type}</span></h4>
                <Highlights items={role.highlights} />
              </section>
            ))}
            <TechnologyList items={job.technologies} />
          </TimelineEntry>
        ))}
      </section>
    </section>
  );
}
