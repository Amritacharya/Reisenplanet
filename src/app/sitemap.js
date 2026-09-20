import { siteUrl } from "@/data/business";
import { packages } from "@/data/packages";
import { adventures } from "@/data/adventures";
import { blogs } from "@/data/blogs";
import { destinations } from "@/data/destinations";

export default function sitemap() {
  const now = new Date();

  const entries = [
    { url: "", priority: 1, changeFrequency: "weekly" },
    { url: "/destination", priority: 0.9, changeFrequency: "weekly" },
    { url: "/trekking", priority: 0.9, changeFrequency: "weekly" },
    { url: "/blogs", priority: 0.7, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.5, changeFrequency: "monthly" },
    ...destinations.map((dest) => ({
      url: `/destination/${dest.slug}`,
      priority: 0.8,
      changeFrequency: "monthly",
    })),
    ...packages.map((pkg) => ({
      url: `/tours/${pkg.slug}`,
      priority: 0.8,
      changeFrequency: "monthly",
    })),
    ...adventures.map((adv) => ({
      url: `/adventures/${adv.slug}`,
      priority: 0.8,
      changeFrequency: "monthly",
    })),
    ...blogs.map((blog) => ({
      url: `/blogs/${blog.slug}`,
      priority: 0.6,
      changeFrequency: "monthly",
    })),
  ];

  return entries.map((entry) => ({
    url: `${siteUrl}${entry.url}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
