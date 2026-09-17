import Link from 'next/link';
import {
  Mountain,
  MapPin,
  Leaf,
  Footprints,
  Sunrise
} from 'lucide-react';
import { destinations } from '@/data/destinations';
import { siteUrl } from '@/data/business';
import JsonLd from '@/components/JsonLd';

export const metadata = {
  title: "Nepal Destinations | Kathmandu, Pokhara, Everest, Annapurna & More",
  description:
    "Explore Nepal's top destinations for trekking and touring — Kathmandu, Pokhara, Chitwan, Lumbini, Everest, Annapurna, Upper Mustang and Langtang Valley.",
  alternates: { canonical: "/destination" },
  openGraph: {
    title: "Explore Nepal's Most Beautiful Destinations | Reisen Planet",
    description:
      "From Himalayan giants to lush jungles and sacred sites — discover Nepal's top travel destinations.",
    url: `${siteUrl}/destination`,
    images: [{ url: "/images/destinations/everest.jpeg", width: 1200, height: 630 }],
  },
};

const destinationsListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: destinations.map((dest, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteUrl}/destination/${dest.slug}`,
    name: dest.name,
  })),
};

export default function Destinations() {
  return (
    <div className="min-h-screen">
      <JsonLd data={destinationsListSchema} />
      <div className="relative bg-[#2e4f1f] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[url('/pattern-leaves.svg')] bg-repeat pointer-events-none"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none"></div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 text-emerald-200/90">
              <Leaf className="h-5 w-5" />
              <span className="text-sm md:text-base font-medium tracking-wide">Discover Nepal</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Explore Nepal's
              <span className="block text-emerald-300/90">Most Beautiful Destinations</span>
            </h1>
            
            <p className="text-lg md:text-xl text-emerald-100/85 max-w-2xl">
              From Himalayan giants to lush jungles and sacred sites — 
              experience the diversity that makes Nepal unforgettable.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {destinations.map((dest) => (
            <Link
              href={`/destination/${dest.slug}`}
              key={dest.slug}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-emerald-100 flex flex-col h-full max-w-sm mx-auto w-full"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={dest.heroImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {dest.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-semibold shadow-md">
                      {dest.badge}
                    </span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-1.5 text-sm mb-2">
                    <MapPin size={16} />
                    <span>{dest.region}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {dest.highlights.slice(0, 3).map((highlight, i) => (
                      <span 
                        key={i}
                        className="text-xs bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-emerald-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {dest.name}
                </h3>
                
                <p className="text-black-700/80 mb-4 flex-grow">
                  {dest.tagline}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-emerald-100">
                  <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
                    <Footprints size={16} />
                    <span>Explore</span>
                  </div>

                  <span className="text-emerald-700 group-hover:text-emerald-900 font-medium text-sm flex items-center gap-1 transition-colors">
                    View Packages
                    <Sunrise size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 md:mt-24 text-center">
          <div className="inline-block p-0.5 bg-gradient-to-r from-emerald-700 to-teal-700 rounded-full">
            <button className="px-6 py-2.5 bg-white rounded-full text-emerald-900 font-semibold text-sm md:text-base hover:bg-emerald-50 transition-colors shadow-md">
              Plan Your Nepal Adventure →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}