import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Stories, travel guides, and tips from Kabsat La Union — your resource for exploring San Juan La Union, surfing, sunset spotting, and the best restaurants in La Union.',
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph/blog',
  },
  openGraph: {
    title: 'Blog — Kabsat La Union',
    description:
      'Travel guides, surf tips, and foodie recommendations for San Juan, La Union from the team at Kabsat.',
    url: 'https://www.kabsatlaunion.com.ph/blog',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-blog-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union blog',
      },
    ],
  },
};

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogIndexPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 to-ocean text-white py-20 px-4 text-center">
        <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
          Kabsat La Union
        </p>
        <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
          The Kabsat Journal
        </h1>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto">
          Travel guides, surf tips, food stories, and everything you need to know
          about San Juan, La Union — from the people who live and eat here.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Post */}
        <div className="mb-16">
          <p className="text-coral font-inter text-sm uppercase tracking-widest mb-6">
            Featured Article
          </p>
          <Link
            href={`/blog/${featured.slug}`}
            className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto min-h-[300px] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block bg-coral/10 text-coral text-xs font-semibold px-3 py-1 rounded-full mb-4 w-fit">
                  {featured.category}
                </span>
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900 mb-4 group-hover:text-ocean transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {featured.description}
                </p>
                <div className="flex items-center justify-between">
                  <time className="text-gray-400 text-sm">
                    {formatDate(featured.publishedAt)}
                  </time>
                  <span className="text-coral font-semibold text-sm group-hover:translate-x-1 transition-transform inline-block">
                    Read More →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* More Articles */}
        <div>
          <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-8">
            More Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2 group-hover:text-ocean transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.description}
                  </p>
                  <time className="text-gray-400 text-xs">
                    {formatDate(post.publishedAt)}
                  </time>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Tags Cloud */}
        <div className="mt-16 pt-16 border-t border-gray-100">
          <h2 className="font-playfair text-xl font-bold text-gray-900 mb-6">
            Browse by Topic
          </h2>
          <div className="flex flex-wrap gap-2">
            {Array.from(new Set(blogPosts.flatMap((p) => p.tags))).map(
              (tag) => (
                <span
                  key={tag}
                  className="bg-tide text-ocean px-4 py-2 rounded-full text-sm font-medium hover:bg-ocean hover:text-white transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Newsletter CTA */}
      <section className="bg-tide py-16 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-3">
            Stay in the Loop
          </h2>
          <p className="text-gray-600 mb-6">
            Get travel tips, event updates, and exclusive offers from Kabsat La Union delivered to your inbox.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            action="#"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-ocean text-gray-800"
              required
            />
            <button
              type="submit"
              className="bg-coral hover:bg-sunset text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200 flex-shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
