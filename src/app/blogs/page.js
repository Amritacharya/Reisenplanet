import Link from "next/link";
import Image from "next/image";
import { blogs as blogsData } from "@/data/blogs";
import { siteUrl } from "@/data/business";
import JsonLd from "@/components/JsonLd";

const blogs = blogsData.filter((post) => post.status === "published");

export const metadata = {
  title: "Travel Blog | Nepal Trekking Tips & Travel Guides",
  description:
    "Read travel guides and tips on trekking in Nepal, the best season to visit, Kathmandu sightseeing, and Chitwan wildlife safaris from Reisen Planet.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Travel Stories & Tips",
    description:
      "Articles on trekking, destinations, culture, and travel advice from Nepal.",
    url: `${siteUrl}/blogs`,
  },
};

const blogsListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Reisen Planet Travel Blog",
  url: `${siteUrl}/blogs`,
  blogPost: blogs.map((blog) => ({
    "@type": "BlogPosting",
    headline: blog.title,
    url: `${siteUrl}/blogs/${blog.slug}`,
    datePublished: blog.publishedAt,
    image: blog.featuredImage ? `${siteUrl}${blog.featuredImage}` : undefined,
  })),
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <JsonLd data={blogsListSchema} />
      <div className="bg-[#2e4f1f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-adamina mb-6">
            Travel Stories & Tips
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Explore our latest articles on trekking, destinations, culture, and travel advice from Nepal and beyond.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {blogs.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl">
            No blog posts available yet. Check back soon!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog._id || blog.slug}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className="relative h-56 overflow-hidden">
                  {blog.featuredImage ? (
                    <Image
                      src={blog.featuredImage}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-gray-900 font-adamina mb-3 line-clamp-2 group-hover:text-green-800 transition-colors">
                    {blog.title}
                  </h2>

                  <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                    {blog.excerpt}
                  </p>


                  <div className="flex items-center justify-between mt-auto">
                    <div className="text-sm text-gray-500">
                      {blog.publishedAt
                        ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "Recently"}
                    </div>

                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-2 text-green-700 font-medium hover:text-green-900 transition-colors group-hover:underline underline-offset-4"
                    >
                      Read More
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}