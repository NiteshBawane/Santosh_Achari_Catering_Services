import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Menu from './sections/Menu';
import Testimonials from './sections/Testimonials';
import Gallery from './sections/Gallery';
import LocalFaq from './sections/LocalFaq';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = (i18n.language || 'en').split('-')[0];
    document.documentElement.lang = lang;

    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = currentUrl;
    }

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = currentUrl;
    }

    const heroImageUrl = `${window.location.origin}/hero-thali.jpg`;
    ['meta[property="og:image"]', 'meta[property="og:image:secure_url"]', 'meta[name="twitter:image"]'].forEach(
      (selector) => {
        const tag = document.querySelector<HTMLMetaElement>(selector);
        if (tag) {
          tag.content = heroImageUrl;
        }
      }
    );
  }, [i18n.language]);

  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href && href.length > 1) {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Menu />
        <Testimonials />
        <Gallery />
        <LocalFaq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default App;
