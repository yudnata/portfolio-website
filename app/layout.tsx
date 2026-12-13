import '@fontsource-variable/quicksand/index.css';
import '@fontsource-variable/shantell-sans/index.css';
import '@fontsource-variable/caveat/index.css';
import '../styles/globals.css';
import { defaultMetadata, defaultViewport, personJsonLd, websiteJsonLd, navigationJsonLd } from '@/components/seo/Seo';
import Header from '@/components/layout/Header';
import { ArrowUp } from 'lucide-react';

export const metadata = defaultMetadata;
export const viewport = defaultViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        {[personJsonLd, websiteJsonLd, navigationJsonLd].map((schema) => (
          <script key={schema['@type']} type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        {children}
        <footer className="site-footer container">
          <span>Yudnata</span>
          <a href="#home">Back to top <ArrowUp size={19} aria-hidden /></a>
        </footer>
      </body>
    </html>
  );
}
