"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export default function UpcomingAdventures() {
  const sliderRef = useRef(null);
  const [adventures, setAdventures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAdventures() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://apireisenplanet.verticalsgrowth.com/api/v1/adventures",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch adventures");
        }

        const data = await response.json();

        // Adjust according to your actual API response structure
        // Most common patterns:
        const adventuresData = data.data || data.results || data || [];

        const formatted = adventuresData.map((adv) => ({
          title: adv.title || "Adventure",
          image: adv.gallery && adv.gallery.length > 0
            ? adv.gallery[0].startsWith("http")
              ? adv.gallery[0]
              : `https://apireisenplanet.verticalsgrowth.com${adv.gallery[0]}`
            : "/images/adventures/annapurna.webp",
          price: adv.price || "Contact for price",
          duration: adv.duration || "Varies",
          link: adv.slug ? `/adventures/${adv.slug}` : "#",
        }));

        setAdventures(formatted);
      } catch (err) {
        console.error("Error fetching adventures:", err);
        setError("Unable to load adventures. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchAdventures();
  }, []);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: -450,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: 450,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left content - unchanged */}
          <div className="lg:col-span-4">
            <h2 className="font-adamina text-4xl lg:text-5xl leading-tight text-gray-900">
              Upcoming Adventures You Can't Miss
            </h2>

            <p className="mt-6 text-gray-600 text-lg max-w-sm">
              Reserve your spot and start your next journey with Reisen.
            </p>

            {/* Arrows */}
            <div className="flex gap-4 mt-20">
              <button
                onClick={scrollLeft}
                disabled={loading || adventures.length === 0}
                className="w-14 h-14 rounded-full bg-green-900 text-white flex items-center justify-center hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                onClick={scrollRight}
                disabled={loading || adventures.length === 0}
                className="w-14 h-14 rounded-full bg-green-900 text-white flex items-center justify-center hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          {/* Right slider */}
          <div className="lg:col-span-8 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-[520px]">
                <p className="text-gray-500 text-xl">Loading adventures...</p>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-[520px]">
                <p className="text-red-600 text-xl text-center">{error}</p>
              </div>
            ) : adventures.length === 0 ? (
              <div className="flex items-center justify-center h-[520px]">
                <p className="text-gray-500 text-xl">No upcoming adventures available</p>
              </div>
            ) : (
              <div
                ref={sliderRef}
                className="flex gap-8 overflow-x-auto scroll-smooth no-scrollbar pb-4"
              >
                {adventures.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    className="relative min-w-[320px] sm:min-w-[380px] lg:min-w-[420px] h-[520px] rounded-[32px] overflow-hidden group flex-shrink-0"
                  >
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badge */}
                    <div className="absolute top-6 left-6 bg-white px-6 py-2 rounded-full font-medium shadow-md">
                      {item.title}
                    </div>

                    {/* Info overlay */}
                    <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-20 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                      <p className="text-white text-2xl font-semibold">
                        Starting at {item.price}
                      </p>
                      <p className="text-white/90 text-lg mt-1">
                        {item.duration}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}