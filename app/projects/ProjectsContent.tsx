'use client';

import { useState } from 'react';
import { projects } from '@/data';
import ProjectGallery from '@/components/ui/ProjectGallery';
import { Folder, WrittenTitle } from '@/components/ui/Doodles';

const categories = ['All', 'Personal', 'Web App', 'Enterprise'] as const;

export default function ProjectsContent() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const visible = projects.filter((item) => category === 'All' || item.category === category);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="container page projects">
      <header className="page-title">
        <h2 id="projects-heading"><Folder /> <WrittenTitle>Project library</WrittenTitle></h2>
      </header>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((item) => (
          <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>
            {item === 'All' ? 'All projects' : item}
          </button>
        ))}
        <span className="sr-only" role="status">{visible.length} projects</span>
      </div>
      <ProjectGallery key={category} items={visible} />
    </section>
  );
}
