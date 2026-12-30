import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Phone, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const serviceAreaKeys = [
  'ghugus',
  'chandrapur',
  'ballarpur',
  'wani',
  'rajura',
  'tadoba',
];

const faqKeys = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

export default function LocalFaq() {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-24 lg:py-28 bg-cream overflow-hidden"
    >
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Service Areas Header & Grid */}
        <div
          className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="section-label inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-coral" />
            {t('faq.areasLabel')}
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal font-semibold mt-3">
            {t('faq.areasTitle')}
          </h2>
          <p className="mt-4 text-gray-dark leading-relaxed">
            {t('faq.areasDesc')}
          </p>
        </div>

        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '150ms' }}
        >
          {serviceAreaKeys.map((key) => (
            <div
              key={key}
              className="bg-white rounded-2xl p-4 text-center shadow-spice border border-coral/10 hover:border-coral/40 transition-colors"
            >
              <div className="w-9 h-9 mx-auto mb-2 rounded-full bg-coral/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-coral" />
              </div>
              <h3 className="font-display text-lg font-semibold text-charcoal">
                {t(`faq.areas.${key}.name`)}
              </h3>
              <p className="text-xs text-gray-dark mt-1 leading-snug">
                {t(`faq.areas.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Header & Accordion */}
        <div className="max-w-4xl mx-auto">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <span className="section-label inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-coral" />
              {t('faq.label')}
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal font-semibold mt-3">
              {t('faq.title')}
            </h2>
            <p className="mt-4 text-gray-dark leading-relaxed max-w-2xl mx-auto">
              {t('faq.subtitle')}
            </p>
          </div>

          <div className="space-y-4">
            {faqKeys.map((key, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={key}
                  className="bg-white rounded-2xl shadow-spice border border-coral/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-cream/60 transition-colors"
                  >
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-charcoal leading-snug">
                      {t(`faq.items.${key}.q`)}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-coral flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-gray-dark text-sm sm:text-base leading-relaxed border-t border-coral/10">
                      {t(`faq.items.${key}.a`)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Local Call CTA */}
          <div className="mt-10 text-center">
            <a
              href="tel:+918626015315"
              className="btn-primary inline-flex items-center gap-2 text-sm sm:text-base"
            >
              <Phone className="w-4 h-4" />
              <span>{t('faq.callCta')}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
