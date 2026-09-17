import { notFound } from "next/navigation";
import Image from "next/image";
import ItineraryAccordion from "@/components/ItineraryAccordion";
import { Check, X } from "lucide-react";
import { packages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { siteUrl } from "@/data/business";
import { stripHtml } from "@/lib/text";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";

function getTour(slug) {
  return packages.find((pkg) => pkg.slug === slug) || null;
}

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export default async function TourDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const tour = await getTour(slug);
  if (!tour) {
    notFound();
  }

  let formattedPrice = tour.price ?? "Contact for price";
  if (typeof tour.price === "string") {
    if (!tour.price.startsWith("$")) {
      formattedPrice = `$${Number(tour.price).toLocaleString()}`;
    }
  } else if (typeof tour.price === "number") {
    formattedPrice = `$${tour.price.toLocaleString()}`;
  }

  const destination = tour.destinations?.length
    ? destinations.find((d) => d.slug === tour.destinations[0])
    : null;

  const tourSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: stripHtml(tour.description),
    image: tour.gallery?.map((img) => `${siteUrl}${img}`),
    touristType: tour.category,
    itinerary: tour.itinerary?.map((day) => ({
      "@type": "TouristAttraction",
      name: `${day.day} - ${day.title}`,
      description: day.description,
    })),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: typeof tour.price === "number" ? tour.price : undefined,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/tours/${tour.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <JsonLd data={tourSchema} />
      <div className="relative h-[60vh] min-h-[500px] w-full">
        {tour.gallery?.length > 0 ? (
          <Image
            src={tour.gallery[0]}
            alt={tour.title}
            fill
            className="object-cover brightness-[0.85]"
            priority
            sizes="100vw"
            quality={85}
          />
        ) : (
          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-500 text-xl">
            No main image available
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

        <div className="absolute bottom-12 left-6 right-6 md:left-12 md:right-12 text-white max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg font-adamina">
            {tour.title}
          </h1>
          <div className="flex flex-wrap gap-6 items-center">
            <p className="text-2xl md:text-3xl font-semibold">
              Starting at {formattedPrice}
            </p>
            <p className="text-xl md:text-2xl opacity-90">
              {tour.duration}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            ...(destination
              ? [{ name: destination.name, href: `/destination/${destination.slug}` }]
              : []),
            { name: tour.title, href: `/tours/${tour.slug}` },
          ]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-16">
            {tour.description && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-adamina">
                  Overview
                </h2>
                <div
                  className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: tour.description }}
                />
              </section>
            )}

            {tour.highlights?.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-adamina">
                  Highlights
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-lg">
                      <span className="text-green-600 text-2xl leading-none">•</span>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(tour.included?.length > 0 || tour.excluded?.length > 0) && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 font-adamina">
                  What's Included & Not Included
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
                  {tour.included?.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-semibold text-green-800 mb-6 flex items-center gap-3">
                        <Check size={28} className="text-green-600" />
                        Included
                      </h3>
                      <ul className="space-y-4">
                        {tour.included.map((item, index) => (
                          <li key={index} className="flex items-start gap-3 text-lg">
                            <Check
                              size={20}
                              className="text-green-600 mt-1 flex-shrink-0"
                            />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {tour.excluded?.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-semibold text-red-800 mb-6 flex items-center gap-3">
                        <X size={28} className="text-red-600" />
                        Not Included
                      </h3>
                      <ul className="space-y-4">
                        {tour.excluded.map((item, index) => (
                          <li key={index} className="flex items-start gap-3 text-lg">
                            <X
                              size={20}
                              className="text-red-600 mt-1 flex-shrink-0"
                            />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {tour.itinerary?.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 font-adamina">
                  Itinerary
                </h2>
                <ItineraryAccordion itinerary={tour.itinerary} />
              </section>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-15">
              <div className="text-center mb-10">
                <p className="text-5xl font-bold text-green-900 mb-2">
                  {formattedPrice}
                </p>
                <p className="text-gray-600 text-lg">per person</p>
                <p className="text-xl font-semibold mt-4 text-gray-800">
                  {tour.duration}
                </p>
              </div>

              <a
                href="/contact"
                className="block w-[240px] bg-green-800 hover:bg-green-700 text-white text-center py-4 rounded-xl font-semibold text-lg transition mb-6 mx-auto"
              >
                Book Now
              </a>
              <p className="text-center text-sm text-gray-500">
                Limited spots • Contact us for custom dates
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const tour = await getTour(slug);

  if (!tour) {
    return { title: "Tour Not Found" };
  }

  const description =
    stripHtml(tour.description).substring(0, 160) || "Discover this amazing tour package with us";

  return {
    title: tour.title,
    description,
    alternates: { canonical: `/tours/${tour.slug}` },
    keywords: [tour.title, tour.category, "Nepal tour package", ...(tour.destinations || [])],
    openGraph: {
      title: `${tour.title} | Reisen Planet`,
      description,
      url: `${siteUrl}/tours/${tour.slug}`,
      images: tour.gallery?.map((img) => ({ url: img, width: 1200, height: 630 })),
      type: "website",
    },
  };
}