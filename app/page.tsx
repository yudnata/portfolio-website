import type { Metadata } from 'next';
import AboutContent from './about/AboutContent';
import ProjectsContent from './projects/ProjectsContent';
import ExperienceContent from './experience/ExperienceContent';
import SkillsContent from './skills/SkillsContent';
import EducationContent from './education/EducationContent';
import ContactContent from './contact/ContactContent';
import ScrollReveals from '@/components/ui/ScrollReveals';
import ScrollClouds from '@/components/ui/ScrollClouds';
import Flight from '@/components/ui/Flight';
import { Sparkle } from '@/components/ui/Doodles';
import { projects } from '@/data';
import { profile, publication } from '@/data/resume';
import HomeContent from '@/app/HomeContent';
import { BASE_URL, SITE_DESCRIPTION, SOCIAL_IMAGE_SIZE } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Gede Yudhi Adinata Putra Kurniawan | Full-Stack & Mobile Developer Portfolio',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Gede Yudhi Adinata Putra Kurniawan',
    'Yudhi Adinata',
    'Yudnata',
    'Yudnata portfolio',
    'Full-Stack & Mobile Developer',
    'Web Developer Bali',
    'React Developer Indonesia',
    'Node.js Developer',
    'Doodle Art Portfolio',
    'Udayana University IT student',
    'frontend developer Indonesia',
    'web developer Denpasar',
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: 'Gede Yudhi Adinata Putra Kurniawan | Full-Stack & Mobile Developer Portfolio',
    description:
      'Explore Yudhi Adinata’s web and mobile apps, work at Viskal, PLEY, and Jinom, and RAG research published at IEEE ICoDSA 2026.',
    url: BASE_URL,
    type: 'profile',
    images: [
      {
        url: '/images/portfolio.png',
        ...SOCIAL_IMAGE_SIZE,
        alt: 'Gede Yudhi Adinata Putra Kurniawan - Full-Stack & Mobile Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gede Yudhi Adinata Putra Kurniawan | Full-Stack & Mobile Developer',
    description:
      'Full-Stack & Mobile Developer — Flutter, Vue.js, Astro, Go, backend systems, and production deployments. Based in Bali, Indonesia.',
    images: ['/images/portfolio.png'],
    creator: '@yudnata',
  },
};

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      name: 'Projects',
      url: BASE_URL + '/#projects',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title + ' - ' + project.subtitle,
        description: project.description,
        url: project.githubUrl ?? project.liveUrl,
        image: BASE_URL + project.image,
      })),
    },
    {
      '@type': 'ScholarlyArticle',
      name: publication.title, url: publication.url,
      identifier: publication.doi, datePublished: '2026-11',
      author: { '@type': 'Person', name: profile.name },
      publisher: { '@type': 'Organization', name: 'IEEE' },
      isPartOf: { '@type': 'PublicationVolume', name: publication.venue },
    },
  ],
};

function Divider() {
  return <div className="sketch-break" aria-hidden><Sparkle /></div>;
}

export default function HomePage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      <ScrollReveals />
      <HomeContent />
      <Flight />
      <AboutContent />
      <Divider />
      <ProjectsContent />
      <ExperienceContent />
      <Divider />
      <SkillsContent />
      <Divider />
      <div className="closing-sections">
        <EducationContent />
        <ContactContent />
        <ScrollClouds />
      </div>
    </main>
  );
}
