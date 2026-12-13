import Image from 'next/image';
import { Languages } from 'lucide-react';
import { WrittenTitle } from '@/components/ui/Doodles';
import { skillGroups } from '@/data/resume';
import './skills.css';

function PencilCup() {
  return (
    <svg className="pencil-cup" aria-hidden viewBox="0 0 180 164" fill="none"
      stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-18 72 88)">
        <path fill="#ffda44" d="M57 94 56 24l9-18 10 18-1 70Z" />
        <path fill="#fff2db" d="m56 24 9-18 10 18-5-2-5 4-5-4Z" />
        <path fill="currentColor" d="m62 13 3-7 4 7Z" />
        <path d="m65 26 1 57" strokeWidth="2.4" />
      </g>
      <g transform="rotate(9 95 75)">
        <path fill="#ffa5bc" d="M83 87 82 16l24 1-1 74Z"/>
        <path d="M83 25h10m-10 9h6m-5 9h10m-10 9h6m-6 9h10" strokeWidth="2.8" />
      </g>
      <path fill="#94b7ff" d="m102 88 29-48 12 6-23 50Z"/>
      <path fill="#fff" d="m131 40 6-10 12 6-6 10Z" />
      <path fill="#315ce6" d="M137 30q5-23 21-19l-2 5q-1 19-7 20Z"/>
      <path fill="#ffdb4f" d="M40 74q43-6 93 0l-9 73q-33 9-75 0Z"/>
      <path fill="#fff" d="M39 72q49-6 96 0l-1 10q-42-4-94 0Z"/>
      <path d="M71 105v5m31-5v5m-23 9q7 10 15 0" strokeWidth="5"/>
      <path stroke="#ed8c55" d="m63 113-3 4m10-4-3 5m42-5-3 4m10-4-3 5"/>
      <path d="M33 153q38 3 112-1M21 76l-11-2m16-9L13 54m24 3-5-12" />
      <path fill="#ffda44" d="M156 83q-1 14-12 17 11 2 12 15 2-13 13-15-11-3-13-17Z" />
    </svg>
  );
}

export default function SkillsContent() {
  return (
    <section id="skills" className="container page skills" aria-labelledby="skills-heading">
      <header className="page-title skill-center">
        <h2 id="skills-heading"><PencilCup /> <WrittenTitle>Technical skills</WrittenTitle></h2>
        <p>Skills and tools highlighted in my latest resume</p>
      </header>
      <div className="skill-grid">
        {skillGroups.map(({ title, skills }) => (
          <section className={skills.length > 5 ? 'tool-group wide' : 'tool-group'} key={title}>
            <h3>{title}</h3>
            <ul>
              {skills.map(({ name, iconSrc }) => (
                <li key={name}>
                  {iconSrc && <Image src={iconSrc} width={36} height={36} alt="" />}
                  {name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="languages">
        <h3><Languages aria-hidden /> Spoken languages</h3>
        <dl>
          <div>
            <dt>
              <svg className="flag" aria-hidden viewBox="0 0 60 40">
                <path fill="white" d="M0 0h60v40H0z" />
                <path fill="#e51b34" d="M0 0h60v20H0z" />
              </svg>
              Indonesian
            </dt>
            <dd>Native</dd>
          </div>
          <div>
            <dt>
              <svg className="flag" aria-hidden viewBox="0 0 60 40">
                <path fill="#18367b" d="M0 0h60v40H0z" />
                <path stroke="white" strokeWidth="8" d="m0 0 60 40M0 40 60 0" />
                <path fill="#dc1534" d="m0 0 30 20h-6L0 4ZM60 0 30 20v-4L54 0ZM0 40l30-20v4L6 40ZM60 40 30 20h6l24 16Z" />
                <path stroke="white" strokeWidth="13" d="M0 20h60M30 0v40" />
                <path stroke="#dc1534" strokeWidth="8" d="M0 20h60M30 0v40" />
              </svg>
              English
            </dt>
            <dd>Professional Working Proficiency</dd>
          </div>
        </dl>
      </section>
    </section>
  );
}
