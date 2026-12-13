import Image from 'next/image';
import { ArrowUp, Download, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/data/resume';
import { Sparkle } from '@/components/ui/Doodles';
import SocialLinks from '@/components/ui/SocialLinks';
import './footer.css';

function FooterSky() {
  return (
    <div className="footer-sky" aria-hidden>
      <svg className="sky-edge" viewBox="0 0 400 92">
        <path fill="#e1ecff" d="M-8 30C9-4 79-9 95 39C116 16 156 23 160 55C191 43 218 60 218 91L-8 98Z" />
        <path fill="white" d="M-8 57Q13 32 38 58C51 34 95 40 99 74C118 56 144 71 146 90C177 69 201 98 221 81Q247 53 274 74C291 58 315 64 320 90Q345 72 361 99H-8Z" />
        <path d="m38 58 4 7m57 9-1 7m179-4-6-5m49 18 1 4M94 39l2 6" />
        <path stroke="#5c87dd" d="M12 74q6-8 14-7m41-4 5-6m3 8 5-6m114 12 6 6m-14-2 6 6m84 6 4-5" />
      </svg>
      <svg className="little-cloud" viewBox="0 0 210 102">
        <path fill="#dceaff" d="M41 49C39 32 54 21 71 28C87-2 133 4 139 35C153 27 171 41 167 55C199 57 195 89 167 89Q106 93 48 90C17 88 12 55 41 49Z" />
        <path fill="white" stroke="none" d="M43 51Q40 24 72 31C86 2 131 5 137 39Q164 28 164 57Q185 57 185 70Q181 81 161 81L47 82Q26 82 26 68Q26 55 43 51Z" />
        <path d="M41 49q5-1 10 1m18-18 3-6m67 9 1 5m27 15-6 1M80 54q6 7 12 0m24 0q6 7 12-1m-29 9q5 6 11-1" />
        <path stroke="#ff94a6" strokeWidth="5" d="m70 63 9-1m52 0 8 1" />
        <path stroke="#5785df" d="M90 25q8-7 18-6m6 1 2 1m34 48 5-6m2 7 4-4" />
        <path fill="#ffdc4d" d="m21 14 3 10 10 3-9 5-3 10-4-10-10-3 9-4zM187 21l3 7 8 3-7 3-3 9-4-8-7-2 7-4z" />
      </svg>
      <svg className="sky-edge" viewBox="0 0 400 92">
        <path fill="#e1ecff" d="M76 96C97 70 119 75 134 85C138 54 177 49 190 63C196 28 237 23 253 48C266 34 281 37 292 41C309-2 359 1 374 28Q393 20 408 35V99Z" />
        <path fill="white" d="M33 99Q45 68 74 82Q94 54 118 78Q133 72 144 86Q177 75 191 98Q222 60 254 84C262 57 301 53 319 70C329 36 372 31 384 58Q399 48 408 58V99Z" />
        <path d="m74 82-2 4m46-9 4 6m68-20 5 4m58-19 4 8m35-15-2 6m29 23-2 7m67-19 3 7" />
        <path stroke="#5c87dd" d="m229 54 7-6m1 9 6-6m70-16q8-9 20-11m9 0 4 1m25 53 5-6m1 7 6-7" />
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-rule" aria-hidden><Sparkle /></div>
        <div className="footer-info">
          <div className="footer-identity">
            <a href="#home" className="signature">
              <Image src="/favicon/star.svg" alt="" width={42} height={42} />
              Yudnata
            </a>
            <p>{profile.title}</p>
            <span><MapPin aria-hidden />{profile.location}</span>
          </div>
          <address>
            <a href={profile.website}><Globe aria-hidden />{new URL(profile.website).hostname}</a>
            <a href={`mailto:${profile.email}`}><Mail aria-hidden />{profile.email}</a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone aria-hidden />{profile.phone}</a>
          </address>
          <div className="footer-links">
            <SocialLinks includeEmail={false} />
            <a className="text-link" href="/assets/resume.pdf" download>Download CV <Download aria-hidden /></a>
          </div>
        </div>
        <div className="footer-credits">
          <small>© {new Date().getFullYear()} {profile.name}. <span>All rights reserved.</span></small>
          <a href="#home">Back to top <ArrowUp aria-hidden /></a>
        </div>
      </div>
      <FooterSky />
    </footer>
  );
}
