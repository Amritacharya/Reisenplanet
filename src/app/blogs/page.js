"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        const res = await fetch("https://apireisenplanet.verticalsgrowth.com/api/v1/blogs", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch blogs: ${res.status}`);
        }

        const result = await res.json();
        // Adjust based on your actual response structure
        const posts = result.data || result.blogs || result || [];

        // Optional: filter only published (if API doesn't already)
        const published = posts.filter((post) => post.status === "published");

        setBlogs(published);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Could not load blog posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero / Header Section */}
      <div className="bg-gradient-to-br from-green-800 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-adamina mb-6">
            Travel Stories & Tips
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Explore our latest articles on trekking, destinations, culture, and travel advice from Nepal and beyond.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-600 text-xl">{error}</div>
        ) : blogs.length === 0 ? (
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
                {/* Image */}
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

                  {/* Optional overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-gray-900 font-adamina mb-3 line-clamp-2 group-hover:text-green-800 transition-colors">
                    {blog.title}
                  </h2>

                  <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                    {blog.excerpt}
                  </p>

                  {/* Meta + Button */}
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