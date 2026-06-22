'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isHome = pathname === '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome || isOpen
          ? 'bg-ivory/95 backdrop-blur-md border-b border-stone/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Kabsat La Union"
              width={48}
              height={48}
              className="rounded-full"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm tracking-wide transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-gold'
                    : scrolled || !isHome
                    ? 'text-stone/70 hover:text-stone'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/scam-warning"
              className="ml-1 flex items-center gap-1 px-4 py-2 text-sm text-red-500/80 hover:text-red-500 transition-colors duration-200"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.834-1.964-.834-2.732 0L3.732 16.5c-.77.834.192 2.5 1.732 2.5z" />
              </svg>
              Scam Alert
            </Link>
            <Link
              href="/contact#reservation"
              className={`ml-3 text-sm tracking-widest uppercase px-6 py-2.5 border transition-all duration-200 ${
                scrolled || !isHome
                  ? 'border-stone text-stone hover:bg-stone hover:text-ivory'
                  : 'border-white/70 text-white hover:bg-white/10'
              }`}
            >
              Reserve
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className={`md:hidden p-2 transition-colors ${
              scrolled || !isHome || isOpen ? 'text-stone' : 'text-white'
            }`}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-px bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden bg-ivory border-t border-stone/10 ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-2 py-3 text-base tracking-wide border-b border-stone/8 transition-colors ${
                pathname === link.href
                  ? 'text-gold'
                  : 'text-stone/70 hover:text-stone'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/scam-warning"
            className="flex items-center gap-2 px-2 py-3 text-base text-red-500/80 hover:text-red-500 transition-colors border-b border-stone/8"
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.834-1.964-.834-2.732 0L3.732 16.5c-.77.834.192 2.5 1.732 2.5z" />
            </svg>
            Scam Alert
          </Link>
          <div className="pt-4 pb-2">
            <Link
              href="/contact#reservation"
              className="block w-full text-center border border-stone text-stone text-sm tracking-widest uppercase py-3.5 hover:bg-stone hover:text-ivory transition-all duration-200"
            >
              Reserve a Table
            </Link>
          </div>
          <div className="flex items-center justify-center gap-4 pt-3 pb-2">
            <a
              href="tel:+639175565116"
              className="flex items-center gap-2 text-stone/60 text-sm hover:text-gold transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
