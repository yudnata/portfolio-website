import Image from 'next/image';
import { technologyIcons } from '@/data/technology';

export default function TechnologyList({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((name) => {
        const icon = technologyIcons[name];
        return (
          <li key={name}>
            {icon && <Image src={icon.src} width={icon.wide ? 42 : 20} height={20} alt="" />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
