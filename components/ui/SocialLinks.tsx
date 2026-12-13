import { Mail } from 'lucide-react';
import { socialLinks } from '@/data';
import { profile } from '@/data/resume';

const marks = {
  GitHub: (
    <path fill="currentColor" d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.34-4.04-1.34-.55-1.38-1.33-1.75-1.33-1.75-1.09-.75.09-.73.09-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.1-.77.42-1.3.76-1.6-2.66-.31-5.46-1.34-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.17 0 0 1-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.29-1.55 3.29-1.23 3.29-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.23v3.2c0 .32.22.69.83.58C20.56 21.79 24 17.3 24 12 24 5.37 18.63 0 12 0Z" />
  ),
  LinkedIn: (
    <path fill="currentColor" fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.2 8.2h3.3V20H4.2ZM5.85 4a1.93 1.93 0 1 0 0 3.86 1.93 1.93 0 1 0 0-3.86ZM9.6 9.2V20h3.35v-5.35c0-1.48.3-2.86 2.12-2.86 1.8 0 1.84 1.65 1.84 2.96V20h3.35v-5.92c0-2.9-.63-5.14-4.02-5.14-1.62 0-2.72.89-3.17 1.74h-.04V9.2Z" />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2.25">
      <rect x="2.05" y="2.05" width="19.9" height="19.9" rx="5.6" />
      <circle cx="12" cy="12" r="4.65" />
      <circle cx="17.95" cy="6.1" r=".35" />
    </g>
  ),
};

export default function SocialLinks({ detailed = false, includeEmail = !detailed }: {
  detailed?: boolean;
  includeEmail?: boolean;
}) {
  return (
    <div className={detailed ? 'profiles' : 'socials'} role="group" aria-label="Social links">
      {socialLinks.map(({ platform, username, url }) => (
        <a key={platform} href={url} target="_blank" rel="noopener noreferrer"
          aria-label={`${platform} ${username}`} title={platform}>
          <svg viewBox="0 0 24 24" aria-hidden width="26" height="26">{marks[platform]}</svg>
          {detailed && <span>{platform}<small>{username}</small></span>}
        </a>
      ))}
      {includeEmail && (
        <a href={`mailto:${profile.email}`} aria-label="Email Yudhi" title={profile.email}>
          <Mail size={28} strokeWidth={2.25} aria-hidden />
        </a>
      )}
    </div>
  );
}
