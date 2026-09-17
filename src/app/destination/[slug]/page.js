import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Mountain, Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { adventures } from "@/data/adventures";
import { siteUrl } from "@/data/business";
import { stripHtml } from "@/lib/text";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";

function getDestination(slug) {
  return destinations.find((dest) => dest.slug === slug) || null;
}

function getRelatedTrips(slug) {
  const relatedPackages = packages
    .filter((pkg) => pkg.destinations?.includes(slug))
    .map((pkg) => ({
      title: pkg.title,
      slug: pkg.slug,
      href: `/tours/${pkg.slug}`,
      image: pkg.gallery?.[0],
      duration: pkg.duration,
      price: pkg.price,
      type: pkg.category,
    }));

  const relatedAdventures = adventures
    .filter((adv) => adv.destinations?.includes(slug))
    .map((adv) => ({
      title: adv.title,
      slug: adv.slug,
      href: `/adventures/${adv.slug}`,
      image: adv.gallery?.[0],
      duration: adv.duration,
      price: adv.price,
      type: adv.difficulty ? `${adv.difficulty} Trek` : "Trek",
    }));

  return [...relatedPackages, ...relatedAdventures];
}

export function generateStaticParams() {
  return destinations.map((dest) => ({ slug: dest.slug }));
}

export default async function DestinationDetailPage({ params }) {
  const { slug } = await params;

  const destination = getDestination(slug);
  if (!destination) {
    notFound();
  }

  const trips = getRelatedTrips(slug);

  const destinationSchema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: stripHtml(destination.description),
    image: destination.gallery?.map((img) => `${siteUrl}${img}`),
    url: `${siteUrl}/destination/${destination.slug}`,
    touristType: destination.badge,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: destination.region,
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <JsonLd data={destinationSchema} />
      <div className="relative h-[55vh] min-h-[440px] w-full">
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          className="object-cover brightness-[0.85]"
          priority
          sizes="100vw"
          quality={85}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10 md:pb-14 text-white">
            {destination.badge && (
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-green-800/90 text-white text-xs sm:text-sm font-semibold shadow-md mb-4">
                {destination.badge}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 drop-shadow-lg font-adamina">
              {destination.name}
            </h1>
            <div className="flex items-center gap-2 text-base sm:text-lg md:text-xl opacity-90">
              <MapPin size={20} />
              <span>{destination.region}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Destinations", href: "/destination" },
            { name: destination.name, href: `/destination/${destination.slug}` },
          ]}
        />
        <Link
          href="/destination"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-green-700 transition-colors group mb-10"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to all destinations
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-14 md:space-y-16">
            <section>
              <p className="text-lg sm:text-xl text-green-800 font-medium mb-4">
                {destination.tagline}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 font-adamina">
                Overview
              </h2>
              <div
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: destination.description }}
              />
            </section>

            {destination.highlights?.length > 0 && (
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 font-adamina">
                  Things to See &amp; Do
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-base sm:text-lg">
                      <span className="text-green-600 text-2xl leading-none">•</span>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 font-adamina">
                Packages &amp; Treks in {destination.name}
              </h2>

              {trips.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
                  <p className="text-gray-600 mb-4">
                    We don't have a fixed package for {destination.name} listed yet.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-green-800 font-semibold hover:text-green-900 transition-colors"
                  >
                    Ask us for a custom itinerary
                    <ArrowRight size={18} />
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {trips.map((trip) => (
                    <Link
                      key={trip.href}
                      href={trip.href}
                      className="group rounded-2xl border border-gray-200 overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={trip.image || "/images/placeholder.jpg"}
                          alt={trip.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-medium text-gray-800 shadow">
                          {trip.type}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-green-800 transition-colors line-clamp-2">
                          {trip.title}
                        </h3>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <Clock size={16} className="text-green-700" />
                            <span>{trip.duration}</span>
                          </div>
                          <span className="font-semibold text-green-900">
                            ${Number(trip.price).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-24 space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 font-adamina">
                Quick Facts
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-green-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Region</p>
                    <p className="text-gray-800 font-medium">{destination.region}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mountain size={20} className="text-green-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Elevation</p>
                    <p className="text-gray-800 font-medium">{destination.elevation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar size={20} className="text-green-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Best Season</p>
                    <p className="text-gray-800 font-medium">{destination.bestSeason}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-green-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Ideal Duration</p>
                    <p className="text-gray-800 font-medium">{destination.idealDuration}</p>
                  </div>
                </div>
              </div>

              <a
                href="/contact"
                className="block w-full bg-green-800 hover:bg-green-700 text-white text-center py-4 rounded-xl font-semibold text-lg transition"
              >
                Plan Your Trip
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = getDestination(slug);

  if (!destination) {
    return { title: "Destination Not Found" };
  }

  return {
    title: destination.name,
    description: destination.tagline,
    alternates: { canonical: `/destination/${destination.slug}` },
    keywords: [destination.name, destination.region, "Nepal travel", "Nepal trekking"],
    openGraph: {
      title: `${destination.name} | Reisen Planet`,
      description: destination.tagline,
      url: `${siteUrl}/destination/${destination.slug}`,
      images: [{ url: destination.heroImage, width: 1200, height: 630 }],
    },
  };
}
