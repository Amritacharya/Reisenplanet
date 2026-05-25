export default function sitemap() {
  const baseUrl = "https://reisenplanet.com";

  const routes = [
    "",
    "/about",
    "/contact",
    "/destinations",
    "/trekking",
    "/tours",
    "/pokhara-tour",
    "/lumbini-tour",
    "/chitwan-tour",
    "/muktinath-tour",
    "/everest-base-camp-trek",
    "/annapurna-base-camp-trek",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}