import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `https://www.kabsatlaunion.com.ph/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Kabsat La Union Blog`,
      description: post.description,
      url: `https://www.kabsatlaunion.com.ph/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      tags: post.tags,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'Kabsat La Union',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Kabsat La Union',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.kabsatlaunion.com.ph/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.kabsatlaunion.com.ph/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="relative h-[50vh] min-h-[350px] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
          <div className="absolute inset-0 flex items-end px-4 pb-10">
            <div className="max-w-4xl mx-auto w-full">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-white/80 hover:text-white text-sm mb-4 transition-colors"
              >
                ← Back to Blog
              </Link>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-coral text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <time className="text-white/80 text-sm">
                  {formatDate(post.publishedAt)}
                </time>
              </div>
              <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
                {post.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Article Body */}
            <article className="lg:col-span-3">
              <p className="text-gray-600 text-lg leading-relaxed mb-8 font-medium border-l-4 border-coral pl-4">
                {post.description}
              </p>
              <div
                className="prose prose-lg max-w-none
                  prose-headings:font-playfair prose-headings:text-gray-900
                  prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4
                  prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                  prose-ul:my-4 prose-li:text-gray-700 prose-li:leading-relaxed
                  prose-strong:text-gray-900 prose-strong:font-semibold
                  prose-a:text-ocean prose-a:no-underline hover:prose-a:text-coral"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <p className="text-sm font-semibold text-gray-500 mb-3">Tags:</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-tide text-ocean text-xs font-medium px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8 p-6 bg-tide rounded-2xl">
                <p className="font-semibold text-gray-900 mb-3">
                  Enjoyed this article?
                </p>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=https://www.kabsatlaunion.com.ph/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
                  >
                    Share on Facebook
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=https://www.kabsatlaunion.com.ph/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
                  >
                    Share on X
                  </a>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-8">
              {/* Visit CTA */}
              <div className="bg-gradient-to-br from-coral to-sunset text-white rounded-2xl p-6 text-center">
                <p className="font-playfair text-lg font-bold mb-2">
                  Visit Kabsat
                </p>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  Beachfront Filipino dining in San Juan, La Union. Open daily 10 AM – 10 PM.
                </p>
                <Link
                  href="/contact#reservation"
                  className="block bg-white text-coral font-semibold text-sm px-4 py-2 rounded-full hover:bg-tide transition-colors"
                >
                  Reserve a Table
                </Link>
              </div>

              {/* Contact Info */}
              <div className="bg-tide rounded-2xl p-6">
                <p className="font-playfair text-lg font-bold text-gray-900 mb-4">
                  Find Us
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>North Shore, Barangay Urbiztondo</p>
                  <p>San Juan, La Union</p>
                  <p className="mt-3">
                    <a href="tel:+639175565116" className="text-ocean hover:text-coral transition-colors">
                      +63 917 556 5116
                    </a>
                  </p>
                  <p>
                    <a href="mailto:kabsatlaunion@gmail.com" className="text-ocean hover:text-coral transition-colors">
                      kabsatlaunion@gmail.com
                    </a>
                  </p>
                  <p className="text-gray-500 text-xs mt-3">
                    Monday–Sunday · 10 AM–10 PM
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Related Posts */}
        <div className="bg-tide py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-8 text-center">
              More from the Kabsat Journal
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedPosts.map((relPost) => (
                <Link
                  key={relPost.slug}
                  href={`/blog/${relPost.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={relPost.image}
                      alt={relPost.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-coral text-xs font-semibold uppercase tracking-wide">
                      {relPost.category}
                    </span>
                    <h3 className="font-playfair text-base font-bold text-gray-900 mt-1 mb-2 group-hover:text-ocean transition-colors leading-tight">
                      {relPost.title}
                    </h3>
                    <time className="text-gray-400 text-xs">
                      {formatDate(relPost.publishedAt)}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/blog"
                className="inline-block border-2 border-ocean text-ocean hover:bg-ocean hover:text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
              >
                View All Articles
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
