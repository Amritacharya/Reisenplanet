// src/app/adventures/[slug]/page.js

import { notFound } from "next/navigation";
import Image from "next/image";
import ItineraryAccordion from "@/components/ItineraryAccordion";
import { Check, X } from "lucide-react";

async function getAdventure(slug) {
  if (!slug || slug === "undefined") {
    console.error("Invalid slug received:", slug);
    return null;
  }

  try {
    const url = `https://apireisenplanet.verticalsgrowth.com/api/v1/adventures/${slug}`;
    console.log(`Fetching: ${url}`);

    const res = await fetch(url, {
      cache: "no-store",
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      console.error(`API error ${res.status} for slug "${slug}"`);
      return null;
    }

    const data = await res.json();
    console.log(`Loaded: ${data.title || "no title"} (slug: ${data.slug})`);
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    return null;
  }
}

export default async function AdventureDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const adventure = await getAdventure(slug);
  if (!adventure) {
    notFound();
  }

  // Price formatting
  let formattedPrice = adventure.price ?? "Contact for price";
  if (typeof adventure.price === "string" && !adventure.price.startsWith("$")) {
    formattedPrice = `$${Number(adventure.price).toLocaleString()}`;
  } else if (typeof adventure.price === "number") {
    formattedPrice = `$${adventure.price.toLocaleString()}`;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[500px] w-full">
        {adventure.gallery?.length > 0 ? (
          <Image
            src={adventure.gallery[0]}
            alt={adventure.title}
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
            {adventure.title}
          </h1>
          <div className="flex flex-wrap gap-6 items-center">
            <p className="text-2xl md:text-3xl font-semibold">
              Starting at {formattedPrice}
            </p>
            <p className="text-xl md:text-2xl opacity-90">
              {adventure.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Left column - main content */}
          <div className="lg:col-span-2 space-y-16">
            {adventure.description && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-adamina">
                  Overview
                </h2>
                <div
                  className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: adventure.description }}
                />
              </section>
            )}

            {adventure.highlights?.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-adamina">
                  Highlights
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {adventure.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-lg">
                      <span className="text-green-600 text-2xl leading-none">•</span>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Included & Excluded */}
            {(adventure.included?.length > 0 || adventure.excluded?.length > 0) && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 font-adamina">
                  What's Included & Not Included
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
                  {/* Included */}
                  {adventure.included?.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-semibold text-green-800 mb-6 flex items-center gap-3">
                        <Check size={28} className="text-green-600" />
                        Included
                      </h3>
                      <ul className="space-y-4">
                        {adventure.included.map((item, index) => (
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

                  {/* Excluded */}
                  {adventure.excluded?.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-semibold text-red-800 mb-6 flex items-center gap-3">
                        <X size={28} className="text-red-600" />
                        Not Included
                      </h3>
                      <ul className="space-y-4">
                        {adventure.excluded.map((item, index) => (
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

            {/* Itinerary */}
            {adventure.itinerary?.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 font-adamina">
                  Itinerary
                </h2>
                <ItineraryAccordion itinerary={adventure.itinerary} />
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-15">
              <div className="text-center mb-10">
                <p className="text-5xl font-bold text-green-900 mb-2">
                  {formattedPrice}
                </p>
                <p className="text-gray-600 text-lg">per person</p>
                <p className="text-xl font-semibold mt-4 text-gray-800">
                  {adventure.duration}
                </p>
              </div>

            <a href="/contact" className="block w-[240px] bg-green-800 hover:bg-green-700 text-white text-center py-4 rounded-xl font-semibold text-lg transition mb-6 mx-auto">Book Now</a>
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

  const adventure = await getAdventure(slug);

  if (!adventure) {
    return { title: "Adventure Not Found | Reisen Planet" };
  }

  return {
    title: `${adventure.title} | Reisen Planet`,
    description: adventure.description?.substring(0, 160) || "Explore this amazing adventure with us",
  };
}