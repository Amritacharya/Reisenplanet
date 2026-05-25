export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],

    sitemap: "https://reisenplanet.com/sitemap.xml",

    host: "https://reisenplanet.com",
  };
}