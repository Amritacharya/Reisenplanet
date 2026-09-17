import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, Clock, User, Share2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { blogs } from '@/data/blogs';
import { business, siteUrl } from '@/data/business';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';

function getBlog(slug) {
  return blogs.find((blog) => blog.slug === slug) || null;
}

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  const blog = await getBlog(slug);

  if (!blog || blog.status !== 'published') {
    notFound();
  }

  const publishDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Date not available';

  const readingTime = blog.content
    ? Math.max(1, Math.ceil(blog.content.split(/\s+/).length / 200))
    : '?';

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.excerpt,
    image: blog.featuredImage ? `${siteUrl}${blog.featuredImage}` : undefined,
    datePublished: blog.publishedAt,
    dateModified: blog.publishedAt,
    author: {
      '@type': 'Organization',
      name: blog.author?.name || business.name,
    },
    publisher: {
      '@type': 'Organization',
      name: business.name,
      logo: {
        '@type': 'ImageObject',
        url: business.logo,
      },
    },
    mainEntityOfPage: `${siteUrl}/blogs/${blog.slug}`,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <JsonLd data={blogSchema} />
      <div className="relative h-[55vh] min-h-[460px] w-full lg:h-[65vh]">
        {blog.featuredImage ? (
          <Image
            src={blog.featuredImage}
            alt={blog.title}
            fill
            className="object-cover brightness-[0.92]"
            priority
            quality={85}
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-950 flex items-center justify-center text-gray-400 text-2xl">
            No cover image available
          </div>
        )}
      </div>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 -mt-16 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 lg:p-12 mb-12">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Blog', href: '/blogs' },
              { name: blog.title, href: `/blogs/${blog.slug}` },
            ]}
          />
          {blog.categories?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {blog.categories.map((cat) => (
                <span
                  key={cat}
                  className="bg-green-50 text-green-800 text-xs md:text-sm px-4 py-1.5 rounded-full font-medium"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-adamina leading-tight mb-6">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-gray-600 text-sm md:text-base mb-10">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-green-700" />
              <span>{publishDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-green-700" />
              <span>{readingTime} min read</span>
            </div>
            {blog.author && (
              <div className="flex items-center gap-2">
                <User size={18} className="text-green-700" />
                <span>{blog.author.name || 'Admin'}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mb-10">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-green-700 transition-colors group mb-12 block"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Back to all articles
          </Link>

          <article className="prose prose-lg md:prose-xl prose-headings:font-adamina prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 max-w-none">
            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
          </article>
        </div>

        {(blog.tags?.length > 0 || blog.keywords?.length > 0) && (
          <div className="mt-16 pt-10 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Tagged with:</h3>
            <div className="flex flex-wrap gap-2">
              {[...new Set([...(blog.tags || []), ...(blog.keywords || [])])].map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 px-4 py-1.5 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 pt-10 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-gray-600 font-medium">Enjoyed this article? Share it:</p>
          </div>
          <div className="flex gap-4">
            <button
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              aria-label="Share on Facebook"
            >
              <Share2 size={20} />
            </button>
            <button
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              aria-label="Share on Twitter"
            >
              <Share2 size={20} />
            </button>
            <button
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              aria-label="Copy link"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: 'Blog Not Found',
    };
  }

  const seoTitle = blog.seo?.metaTitle || blog.title;
  const seoDesc = blog.seo?.metaDescription || blog.excerpt?.substring(0, 160) || '';

  return {
    title: seoTitle,
    description: seoDesc,
    alternates: { canonical: `/blogs/${blog.slug}` },
    keywords: [...(blog.tags || []), ...(blog.keywords || [])],
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: `${siteUrl}/blogs/${blog.slug}`,
      type: 'article',
      publishedTime: blog.publishedAt,
      images: blog.featuredImage ? [{ url: blog.featuredImage }] : undefined,
    },
  };
}