"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, Mountain, DollarSign, ArrowRight } from "lucide-react";

export default function TrekkingPage() {
  const [adventures, setAdventures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAdventures() {
      try {
        setLoading(true);
        const res = await fetch("https://apireisenplanet.verticalsgrowth.com/api/v1/adventures", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`API responded with status ${res.status}`);
        }

        const data = await res.json();

        const items = data.data || data.adventures || data.results || data || [];
        
        const formatted = items.map((item) => ({
          title: item.title || "Unnamed Trek",
          slug: item.slug,
          image: item.gallery?.[0] || item.image || "/images/placeholder-trek.jpg",
          duration: item.duration || "N/A",
          price: item.price
            ? typeof item.price === "number"
              ? item.price
              : Number(item.price.replace(/[^0-9.]/g, "")) || 0
            : 0,
          difficulty: item.difficulty || item.level || "Moderate", 
          description: item.description?.substring(0, 120) + "..." || "",
        }));

        setAdventures(formatted);
      } catch (err) {
        console.error("Failed to load treks:", err);
        setError("Unable to load trekking adventures. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchAdventures();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading epic treks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md px-6">
          <p className="text-red-600 text-xl mb-4">Oops!</p>
          <p className="text-gray-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] bg-gradient-to-br from-green-900 to-teal-900">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-adamina mb-6 drop-shadow-lg">
              Trekking Adventures in Nepal
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              Conquer majestic peaks, explore ancient trails, and create memories that last a lifetime
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-adamina mb-4">
            Our Featured Treks
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From moderate hill walks to challenging high-altitude expeditions — find your perfect Himalayan journey
          </p>
        </div>

        {adventures.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl">
            No trekking adventures available at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {adventures.map((trek, index) => (
              <div
                key={trek.slug || index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={trek.image}
                    alt={trek.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => (e.currentTarget.src = "/images/placeholder-trek.jpg")}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-700 text-white text-sm font-medium px-4 py-1.5 rounded-full shadow">
                      {trek.difficulty}
                    </span>
                  </div>

                  {/* Price tag */}
                  {trek.price > 0 && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                      <span className="text-green-800 font-bold">
                        ${trek.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-600 block text-center">from</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 font-adamina line-clamp-2 group-hover:text-green-800 transition-colors">
                    {trek.title}
                  </h3>

                  <p className="text-gray-600 mb-6 line-clamp-3 min-h-[4.5rem]">
                    {trek.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-green-700" />
                      <span>{trek.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mountain size={18} className="text-green-700" />
                      <span>{trek.difficulty}</span>
                    </div>
                  </div>

                  <Link
                    href={`/adventures/${trek.slug}`}  
                    className="block w-full bg-green-800 hover:bg-green-900 text-white font-medium text-center py-4 rounded-xl transition duration-300 flex items-center justify-center gap-2 group-hover:scale-[1.02]"
                  >
                    View Details
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}