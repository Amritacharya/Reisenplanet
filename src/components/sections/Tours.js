"use client";

import { useState, useEffect } from "react";
import { Clock, Users } from "lucide-react";
import { useRouter } from "next/navigation"; 

export default function FeaturedTours() {
  const [activeTab, setActiveTab] = useState("Group Tour");
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const router = useRouter();

  const tabs = ["Group Tour", "Private Tour", "Family Tour", "Honeymoon"];

  useEffect(() => {
    async function fetchTours() {
      try {
        setLoading(true);
        const res = await fetch("https://apireisenplanet.verticalsgrowth.com/api/v1/packages", {
          method: "GET",
          headers: {
            "Accept": "application/json",
          },
          cache: "no-store", 
        });

        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }

        const data = await res.json();

        const formattedTours = (data.data || data.packages || data.results || data || []).map((item) => ({
          title: item.title || item.name || "Untitled Tour",
          image: item.gallery?.[0] || item.image || item.mainImage || "/images/placeholder.jpg",
          duration: item.duration || "N/A",
          guests: item.guests || "2 - 8 guests", 
          price: item.price
            ? typeof item.price === "number"
              ? `$${item.price.toFixed(2)}`
              : item.price.startsWith("$")
                ? item.price
                : `$${item.price}`
            : "$0.00",
          category: item.category || item.type || "Group Tour",
          slug: item.slug, 
        }));

        setTours(formattedTours);
      } catch (err) {
        console.error("Failed to fetch tours:", err);
        setError("Could not load featured tours. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchTours();
  }, []);

  const filteredTours = tours.filter(
    (tour) => tour.category === activeTab
  );

  const handleCardClick = (slug) => {
    if (slug) {
      router.push(`/tours/${slug}`);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* HEADER */}
        <div className="mb-10">
          <h2 className="font-adamina text-4xl text-gray-900">
            Our Featured Tours
          </h2>
          <p className="mt-2 text-gray-600 font-abel">
            Favorite destinations based on customer reviews
          </p>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full border text-sm transition
                ${
                  activeTab === tab
                    ? "bg-green-900 text-white border-green-900"
                    : "border-gray-400 text-gray-700 hover:border-green-900"
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* LOADING / ERROR / CONTENT */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">
            Loading featured tours...
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">{error}</div>
        ) : filteredTours.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No tours found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour, index) => (
              <div
                key={index}
                onClick={() => handleCardClick(tour.slug)}
                className="rounded-2xl border border-gray-200 overflow-hidden bg-white cursor-pointer hover:shadow-xl transition-shadow duration-300"
              >
                {/* IMAGE */}
                <div className="relative h-[260px]">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/images/placeholder.jpg"; // fallback image
                    }}
                  />

                  {/* BADGE */}
                  <span className="absolute top-4 left-4 bg-white px-4 py-1 rounded-full text-sm shadow">
                    Top Rated
                  </span>
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 leading-snug">
                    {tour.title}
                  </h3>

                  {/* META */}
                  <div className="flex items-center gap-6 text-sm text-gray-600 mt-4">
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      {tour.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      {tour.guests}
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="mt-6 text-lg font-semibold text-gray-900">
                    {tour.price}
                    <span className="text-sm font-normal text-gray-600">
                      {" "} / person
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}