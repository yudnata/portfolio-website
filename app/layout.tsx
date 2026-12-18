import '@fontsource-variable/quicksand/index.css';
import '@fontsource-variable/shantell-sans/index.css';
import '@fontsource-variable/caveat/index.css';
import '../styles/globals.css';
import { defaultMetadata, defaultViewport, personJsonLd, websiteJsonLd, navigationJsonLd } from '@/components/seo/Seo';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Analytics } from '@vercel/analytics/next';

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
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
