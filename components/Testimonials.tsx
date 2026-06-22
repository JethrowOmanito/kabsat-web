import type { GoogleReview } from '@/app/page';

interface Props {
  reviews: GoogleReview[];
  rating: number;
  total: number;
  source: 'google' | 'static';
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? 'text-gold' : 'text-stone/15'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({ reviews, rating, total, source }: Props) {
  return (
    <section className="py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-inter text-xs uppercase tracking-[0.3em] mb-5">
            Guest Reviews
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-stone mb-5">
            What Our Kabsats Say
          </h2>
          <p className="text-stone/55 text-base max-w-xl mx-auto font-light leading-relaxed">
            Words from the people who matter most — the guests who have shared a table with us.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-semibold text-stone text-sm">{rating.toFixed(1)}</span>
            {total > 0 ? (
              <span className="text-stone/40 text-sm">{total.toLocaleString()} Google reviews</span>
            ) : (
              <span className="text-stone/40 text-sm">Google reviews</span>
            )}
            {source === 'google' && (
              <span className="text-xs bg-stone/8 text-stone/50 px-2 py-0.5 ml-1">
                Live
              </span>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <div
              key={`${review.author_name}-${index}`}
              className="bg-linen p-8 border border-stone/6 hover:border-stone/12 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <StarRating rating={review.rating} />
                <span className="text-stone/35 text-xs tracking-wide">{review.relative_time_description}</span>
              </div>
              <blockquote className="text-stone/65 leading-relaxed mb-6 text-sm font-light italic">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                {review.profile_photo_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={review.profile_photo_url}
                    alt={review.author_name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold text-sm flex-shrink-0">
                    {review.author_name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-stone text-sm">{review.author_name}</p>
                  {source === 'google' && (
                    <p className="text-stone/40 text-xs flex items-center gap-1 mt-0.5">
                      <svg className="w-3 h-3" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Google review
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/maps?cid=11965429938327684135"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-stone/20 text-stone/60 text-sm tracking-widest uppercase px-8 py-3.5 hover:border-stone/50 hover:text-stone transition-all duration-300"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            See All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
