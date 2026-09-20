"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { adventures as adventuresData } from "@/data/adventures";

const adventures = adventuresData.map((adv) => ({
  title: adv.title,
  image: adv.gallery?.[0] || "/images/adventures/annapurna.webp",
  price: `$${Number(adv.price).toLocaleString()}`,
  duration: adv.duration,
  link: `/adventures/${adv.slug}`,
}));

export default function UpcomingAdventures() {
  const sliderRef = useRef(null);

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
          <div className="lg:col-span-4">
            <h2 className="font-adamina text-4xl lg:text-5xl leading-tight text-gray-900">
              Upcoming Adventures You Can't Miss
            </h2>

            <p className="mt-6 text-gray-600 text-lg max-w-sm">
              Reserve your spot and start your next journey with Reisen.
            </p>

            <div className="flex gap-4 mt-20">
              <button
                onClick={scrollLeft}
                disabled={adventures.length === 0}
                className="w-14 h-14 rounded-full bg-green-900 text-white flex items-center justify-center hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                onClick={scrollRight}
                disabled={adventures.length === 0}
                className="w-14 h-14 rounded-full bg-green-900 text-white flex items-center justify-center hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 overflow-hidden">
            {adventures.length === 0 ? (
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
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute top-6 left-6 bg-white px-6 py-2 rounded-full font-medium shadow-md">
                      {item.title}
                    </div>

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