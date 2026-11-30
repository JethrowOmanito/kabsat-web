'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'What are your opening hours?',
    answer:
      'Kabsat La Union is open every day of the week — Monday through Sunday — from 10:00 AM to 10:00 PM. We never close on holidays; in fact, we tend to be busiest on long weekends, so booking in advance is recommended.',
  },
  {
    question: 'Do I need a reservation?',
    answer:
      'Reservations are strongly recommended, especially on Fridays, Saturdays, and Philippine public holidays when we fill up quickly. You can reserve via our website reservation form, call us at +63 917 556 5116, or message us on Facebook. For groups of 6 or more, we highly encourage booking at least 2–3 days ahead.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer:
      'Absolutely — walk-ins are always welcome, subject to table availability. On weekday afternoons, you can usually walk straight in. On Friday and Saturday evenings and during school holidays, walk-in availability is limited. We always do our best to accommodate everyone.',
  },
  {
    question: 'Is there parking available?',
    answer:
      'Yes, we have free on-site parking available for guests. It can fill up on busy weekend nights, so arriving a bit early is advisable. There is also additional parking along the beachfront road within a short walk.',
  },
  {
    question: 'Do you offer vegetarian options?',
    answer:
      'Yes! We have several vegetarian-friendly dishes including our Poqui-Poqui (fire-roasted eggplant with eggs and tomatoes — a traditional Ilocano vegetarian dish), Fresh Lumpia, Halo-Halo, Mango Float, Leche Flan, and a selection of non-alcoholic drinks. Please inform your server of any dietary requirements.',
  },
  {
    question: 'Is the restaurant family-friendly?',
    answer:
      'Absolutely. Kabsat La Union welcomes guests of all ages. Families with children are a core part of our community, especially on weekends. We have high chairs available on request.',
  },
  {
    question: 'Can I host private events at Kabsat?',
    answer:
      'Yes! We accommodate private events for groups of 10 or more, including birthday celebrations, anniversaries, company team dinners, and post-surf parties. Contact us at kabsatlaunion@gmail.com or message us on Facebook to discuss your event.',
  },
  {
    question: 'Do you have beachfront seating?',
    answer:
      'Yes — outdoor beachfront seating is one of the most loved features of Kabsat La Union. Our tables are positioned to face the South China Sea. We also have covered indoor seating available for guests who prefer shade or when it rains.',
  },
  {
    question: 'Are pets allowed?',
    answer:
      'Small, well-behaved pets on a leash are welcome in our outdoor beachfront area. We ask that pets are not brought into the indoor air-conditioned dining area. We love animals at Kabsat — you may even meet our resident beach dog, Bagnet.',
  },
  {
    question: 'Do you offer takeout?',
    answer:
      'Yes, takeout orders are available during all opening hours. You can call us at +63 917 556 5116 or message us on Facebook to place your order in advance. We use compostable packaging for all takeout orders.',
  },
  {
    question: 'Do you accept credit cards?',
    answer:
      'Yes, we accept all major credit cards (Visa, Mastercard, AMEX) as well as GCash and PayMaya. Cash is also gladly accepted.',
  },
  {
    question: 'How far are you from the surfing area?',
    answer:
      'We are located right on the Urbiztondo beachfront, just 2–3 minutes walk from the main surf break. Many surfers come directly to us for a post-surf meal.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section className="py-28 px-6 bg-linen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-gold font-inter text-xs uppercase tracking-[0.3em] mb-5">
            Got Questions?
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl text-stone mb-5">
            Frequently Asked Questions
          </h2>
          <p className="text-stone/55 text-base font-light">
            Everything you need to know before visiting Kabsat La Union.
          </p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-stone/10">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                className="w-full text-left px-0 py-5 flex items-center justify-between gap-4 focus:outline-none group"
              >
                <span className={`font-playfair text-base sm:text-lg leading-snug transition-colors duration-200 ${openIndex === index ? 'text-gold' : 'text-stone group-hover:text-gold'}`}>
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
                  <svg className="w-4 h-4 text-stone/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="pb-5 text-stone/55 leading-relaxed text-sm font-light">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-14 border border-stone/15 p-8 text-center">
          <h3 className="font-playfair text-lg text-stone mb-3">
            Still have a question?
          </h3>
          <p className="text-stone/50 mb-7 text-sm font-light">
            Our team is happy to help. Reach out and we will get back to you quickly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://www.facebook.com/kabsatlaunion"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-stone/25 text-stone/60 text-xs tracking-widest uppercase px-6 py-3 hover:border-stone/50 hover:text-stone transition-all duration-200"
            >
              Message on Facebook
            </a>
            <a
              href="tel:+639175565116"
              className="inline-block border border-stone/25 text-stone/60 text-xs tracking-widest uppercase px-6 py-3 hover:border-stone/50 hover:text-stone transition-all duration-200"
            >
              Call Us
            </a>
            <a
              href="mailto:kabsatlaunion@gmail.com"
              className="inline-block border border-stone/25 text-stone/60 text-xs tracking-widest uppercase px-6 py-3 hover:border-stone/50 hover:text-stone transition-all duration-200"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
