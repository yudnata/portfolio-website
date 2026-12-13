import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type EntryProps = {
  name: string;
  logo: string;
  period: string;
  location?: string;
  current?: boolean;
  website?: string;
  children: ReactNode;
};

export function TimelineEntry({ name, logo, period, location, current, website, children }: EntryProps) {
  return (
    <article className="entry">
      <div className="when">
        <p>{period}</p>
        <span>{location}</span>
        {current && <small>Currently working</small>}
      </div>
      <div className="sheet">
        <header className="entry-heading">
          <span className="entry-logo">
            <Image src={logo} alt="" fill sizes="96px" quality={100} />
          </span>
          <h3>
            {website ? (
              <a href={website} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight aria-hidden />
              </a>
            ) : name}
          </h3>
        </header>
        {children}
      </div>
    </article>
  );
}

export function Highlights({ items }: { items: string[] }) {
  return <ul className="highlights">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
