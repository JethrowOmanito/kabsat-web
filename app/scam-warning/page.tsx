import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Scam Warning — Protect Yourself',
  description:
    'Kabsat La Union official warning: beware of fake Facebook pages, fake booking numbers, and imposters. Only use our verified official channels to book.',
  openGraph: {
    title: 'Scam Warning | Kabsat La Union',
    description:
      'Beware of fake pages and scammers posing as Kabsat La Union. Here are our only official channels.',
    url: 'https://www.kabsatlaunion.com.ph/scam-warning',
  },
  alternates: { canonical: 'https://www.kabsatlaunion.com.ph/scam-warning' },
};

const officialChannels = [
  {
    label: 'Official Website',
    value: 'www.kabsatlaunion.com.ph',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    label: 'Official Booking Number',
    value: '+63 917 556 5116',
    href: 'tel:+639175565116',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'Official Facebook Page',
    value: 'facebook.com/kabsatlaunion',
    href: 'https://www.facebook.com/kabsatlaunion',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Official Instagram',
    value: '@kabsatlaunion',
    href: 'https://instagram.com/kabsatlaunion',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'Official Email',
    value: 'kabsatlaunion@gmail.com',
    href: 'mailto:kabsatlaunion@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const redFlags = [
  'Asks you to pay a deposit via GCash, Maya, or bank transfer to a personal number before your visit',
  'Sends you a booking confirmation through an unofficial Facebook Messenger account',
  'Offers prices significantly lower than our published menu (too good to be true)',
  'Uses a phone number other than +63 917 556 5116 to confirm "reservations"',
  'Has a Facebook page that looks similar to ours but with a slightly different name or fewer followers',
  'Asks for personal details (full name, ID, credit card info) over chat to "secure" a booking',
  'Promises exclusive discounts, free meals, or giveaways not listed on our official channels',
  'Claims to be a Kabsat staff member contacting you about a "contest" you never joined',
];

export default function ScamWarningPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-red-600 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.834-1.964-.834-2.732 0L3.732 16.5c-.77.834.192 2.5 1.732 2.5z" />
              </svg>
            </div>
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold mb-4">
            Scam Warning — Protect Yourself
          </h1>
          <p className="text-red-100 text-lg leading-relaxed max-w-2xl mx-auto">
            We have been made aware of fake Facebook pages, fake booking accounts, and imposters
            posing as Kabsat La Union. Please read this page carefully before making any payment or
            sharing personal information.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-14 space-y-12">

        {/* Official Channels */}
        <section>
          <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
            Our Only Official Channels
          </h2>
          <p className="text-gray-600 mb-6">
            Kabsat La Union will <strong>only</strong> contact you and accept reservations through
            these verified channels. If someone contacts you from any other account, number, or
            page claiming to be us — it is NOT us.
          </p>
          <div className="space-y-3">
            {officialChannels.map((ch) => (
              <div
                key={ch.label}
                className="flex items-center gap-4 bg-white border border-green-200 rounded-xl px-5 py-4"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                  {ch.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-0.5">{ch.label}</p>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="font-semibold text-green-700 hover:underline break-all"
                    >
                      {ch.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-green-700 break-all">{ch.value}</p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 font-semibold px-2.5 py-1 rounded-full">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Red Flags */}
        <section>
          <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
            Red Flags to Watch Out For
          </h2>
          <p className="text-gray-600 mb-6">
            Do not proceed — and report to us immediately — if anyone claiming to be Kabsat La Union
            does any of the following:
          </p>
          <div className="space-y-3">
            {redFlags.map((flag, i) => (
              <div key={i} className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl px-5 py-4">
                <div className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center mt-0.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{flag}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What we never do */}
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
          <h2 className="font-playfair text-xl font-bold text-amber-900 mb-4">
            What Kabsat La Union Will NEVER Do
          </h2>
          <ul className="space-y-3 text-amber-800 text-sm">
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>We will <strong>never</strong> ask for a reservation deposit sent to a personal GCash, Maya, or bank account.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>We will <strong>never</strong> contact you from a personal Facebook profile to confirm a booking.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>We will <strong>never</strong> ask for your credit card number, password, or ID over chat.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>We will <strong>never</strong> run booking contests that require you to send money first.</span>
            </li>
          </ul>
        </section>

        {/* If you've been scammed */}
        <section>
          <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
            If You Think You&apos;ve Been Targeted
          </h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 text-gray-700 text-sm leading-relaxed">
            <p>
              <strong>1. Do not send any money.</strong> Once a payment is made to a scammer it is
              extremely difficult to recover.
            </p>
            <p>
              <strong>2. Report the fake page.</strong> Use Facebook&apos;s &quot;Report&quot; feature on the
              impersonating account and select &quot;Pretending to be a business&quot;.
            </p>
            <p>
              <strong>3. Contact us directly.</strong> Message our official Facebook page or call
              <strong> +63 917 556 5116</strong> so we are aware and can warn others.
            </p>
            <p>
              <strong>4. File a report.</strong> You may file a report with the Philippine National
              Police Anti-Cybercrime Group (PNP ACG) at{' '}
              <a
                href="https://www.acg.pnp.gov.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean underline"
              >
                acg.pnp.gov.ph
              </a>{' '}
              or call their hotline at <strong>0998-598-8116</strong>.
            </p>
          </div>
        </section>

        {/* CTA back to site */}
        <div className="text-center pt-4 pb-8">
          <p className="text-gray-500 text-sm mb-4">
            Always verify with us before making any payment. When in doubt — call us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+639175565116"
              className="inline-flex items-center justify-center gap-2 bg-coral hover:bg-sunset text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call +63 917 556 5116
            </a>
            <a
              href="https://www.facebook.com/kabsatlaunion"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#1565d8] text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Verify on Official Facebook
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-full transition-colors duration-200"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>

      {/* Scam Evidence Section */}
      <div className="bg-gray-900 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Official Notices
            </span>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-2">
              Known Fake Pages &amp; Scam Content
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              These are real scam notifications and fake pages that have been reported. Do not engage with any account that is not our official page.
            </p>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {[
              { src: '/images/scam/scam-01.png', alt: 'Official Kabsat La Union warning: fake pages and AI-generated ads marked FRAUD and SCAM' },
              { src: '/images/scam/scam-02.png', alt: 'Official Kabsat La Union announcement showing verified Facebook and Instagram accounts' },
              { src: '/images/scam/scam-03.png', alt: 'Official Kabsat La Union scam warning: fake website posing as Kabsat La Union' },
              { src: '/images/scam/scam-04.png', alt: 'Fake Facebook page "Kabsat Beach Resort, La Union" with 34K followers — marked FRAUD and SCAM' },
              { src: '/images/scam/scam-05.png', alt: 'Fake Facebook page "Kabsat Resort La Union" with 30K followers and blue badge — marked FRAUD and SCAM' },
              { src: '/images/scam/scam-06.png', alt: 'Fake Facebook page "Kabsat La Union Villa" with 3.9K followers — marked FRAUD and SCAM' },
              { src: '/images/scam/scam-07.png', alt: 'Fake Facebook page "kabsat La Union" with 5K followers — marked FRAUD and SCAM' },
            ].map((img) => (
              <div key={img.src} className="break-inside-avoid overflow-hidden rounded-xl bg-gray-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-8">
            These notices were issued by the official Kabsat La Union team. Report fake pages via Facebook&apos;s &quot;Report&quot; feature → &quot;Pretending to be a business&quot;.
          </p>
        </div>
      </div>
    </main>
  );
}
