import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/data/resume';
import { WrittenTitle } from '@/components/ui/Doodles';
import SocialLinks from '@/components/ui/SocialLinks';
import ContactClouds from './ContactClouds';
import './contact.css';

export default function ContactContent() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="page contact">
      <div className="container postcard">
        <div className="message">
          <h2 id="contact-heading"><WrittenTitle prefix="Get in">touch</WrittenTitle></h2>
          <p>Feel free to reach out for collaborations or just a friendly hello!</p>
          <SocialLinks detailed />
          <svg className="letter" aria-hidden viewBox="0 0 290 94" fill="none"
            stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 58q41-22 98-14m-63 12q28-5 51-2m-4-24 15-1" stroke="#315ce6" />
            <g transform="rotate(-9 175 48)">
              <path fill="#caddff" d="M129 20q44-2 95 0l-1 57q-50 2-96 0Z" />
              <path fill="white" d="m129 20 46 36 49-36q-50-2-95 0Z" />
              <path d="m128 76 34-28m27 0 34 28" />
              <path fill="#ff91a3" d="M175 63c-33-18-10-35 0-22 12-14 30 5 0 22Z" />
            </g>
            <path d="m236 17 8-10m-3 20 15-6m-14 16 10 2"/>
          </svg>
        </div>
        <address className="recipient">
          <div className="stamp" aria-hidden>
            <Image src="/favicon/star.svg" alt="" width={48} height={48} />
          </div>
          <a href={`mailto:${profile.email}`}>
            <Mail aria-hidden /><span>Email</span>{profile.email}
          </a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>
            <Phone aria-hidden /><span>Phone</span>{profile.phone}
          </a>
          <div><MapPin aria-hidden /><span>Location</span>{profile.location}</div>
        </address>
      </div>
      <ContactClouds />
    </section>
  );
}
