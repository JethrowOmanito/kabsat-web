import Link from 'next/link';

export default function StickyBookingButton() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-ivory border-t border-stone/10 shadow-lg px-4 py-3">
      <div className="flex items-center gap-2 max-w-sm mx-auto">
        {/* Phone */}
        <a
          href="tel:+639175565116"
          aria-label="Call Kabsat La Union"
          className="flex-shrink-0 w-12 h-12 border border-stone/15 flex items-center justify-center hover:border-stone/40 transition-colors"
        >
          <svg className="w-4.5 h-4.5 text-stone/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>

        {/* Reserve Button */}
        <Link
          href="/contact#reservation"
          className="flex-1 bg-stone text-ivory text-xs font-medium text-center tracking-widest uppercase py-3.5 hover:bg-stone/80 transition-colors duration-200"
        >
          Reserve a Table
        </Link>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/kabsatlaunion"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Kabsat La Union on Facebook"
          className="flex-shrink-0 w-12 h-12 border border-stone/15 flex items-center justify-center hover:border-stone/40 transition-colors"
        >
          <svg className="w-4.5 h-4.5 text-stone/60" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
