import Link from 'next/link';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone text-ivory/50">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <p className="font-playfair text-2xl text-ivory">Kabsat</p>
              <p className="font-inter text-xs tracking-[0.25em] uppercase text-gold/70 mt-0.5">La Union</p>
            </div>
            <p className="text-ivory/40 text-sm leading-relaxed mb-6 font-light">
              A beachfront Filipino kitchen and bar in Urbiztondo, San Juan, La Union.
              Where everyone is family — kabsat.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/kabsatlaunion"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kabsat La Union on Facebook"
                className="w-9 h-9 border border-ivory/15 flex items-center justify-center hover:border-gold/50 hover:text-gold transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/kabsatlaunion"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kabsat La Union on Instagram"
                className="w-9 h-9 border border-ivory/15 flex items-center justify-center hover:border-gold/50 hover:text-gold transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-ivory text-base mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/40 hover:text-gold text-sm font-light transition-colors duration-200 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-playfair text-ivory text-base mb-5">Opening Hours</h3>
            <div className="space-y-2.5 text-sm text-ivory/40 font-light">
              <div className="flex justify-between gap-4">
                <span>Monday – Friday</span>
                <span className="text-ivory/60">10 AM – 10 PM</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="text-ivory/60">10 AM – 10 PM</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-ivory/60">10 AM – 10 PM</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-ivory text-base mb-5">Get in Touch</h3>
            <div className="space-y-3 text-sm font-light">
              <div className="flex items-start gap-2.5 text-ivory/40">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>North Shore, Barangay Urbiztondo, San Juan, La Union</span>
              </div>
              <a href="tel:+639175565116" className="flex items-center gap-2.5 text-ivory/40 hover:text-gold transition-colors">
                <svg className="w-4 h-4 flex-shrink-0 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +63 917 556 5116
              </a>
              <a href="mailto:kabsatlaunion@gmail.com" className="flex items-center gap-2.5 text-ivory/40 hover:text-gold transition-colors">
                <svg className="w-4 h-4 flex-shrink-0 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                kabsatlaunion@gmail.com
              </a>
              <div className="pt-3">
                <Link
                  href="/contact#reservation"
                  className="inline-block border border-ivory/20 text-ivory/50 text-xs tracking-widest uppercase px-5 py-2.5 hover:border-gold/60 hover:text-gold transition-all duration-200"
                >
                  Reserve a Table
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scam Warning Banner */}
      <div className="border-t border-red-900/30 bg-red-950/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-red-400/70 text-xs">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.834-1.964-.834-2.732 0L3.732 16.5c-.77.834.192 2.5 1.732 2.5z" />
            </svg>
            <span>
              <strong className="text-red-400">Scam Alert:</strong> Only trust our official channels. Official booking: +63 917 556 5116
            </span>
          </div>
          <Link href="/scam-warning" className="text-red-400/60 hover:text-red-400 text-xs tracking-wide transition-colors whitespace-nowrap">
            Read more →
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/8">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory/25 tracking-wide">
          <p>© {year} Kabsat La Union. All rights reserved.</p>
          <p>North Shore, Barangay Urbiztondo, San Juan, La Union, Philippines</p>
        </div>
      </div>
    </footer>
  );
}
