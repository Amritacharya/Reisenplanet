"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-12 lg:py-16">
      {/* FULL WIDTH CONTAINER */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          {/* HERO IMAGE */}
          <img
            src="/images/hero.jpg"
            alt="Trekker overlooking Himalayan mountains"
            className="w-full h-[420px] sm:h-[520px] md:h-[620px] lg:h-[670px] object-cover"
          />

          {/* BOTTOM GRADIENT OVERLAY */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent pt-20 pb-12">
            {/* INNER CONTENT (NO RIGHT PADDING) */}
            <div className="mx-auto max-w-[1400px] pl-15 pr-15">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
                
                {/* LEFT: TITLE */}
                <div>
                  <h1 className="font-adamina text-1xl sm:text-5xl md:text-6xl lg:text-1xl text-white font-normal leading-tight drop-shadow-2xl">
                    Let’s Explore Destinations You’ve Only Imagined.
                  </h1>
                </div>

                {/* RIGHT: TEXT + BUTTON */}
                <div className="flex justify-end">
                  <div className="max-w-md text-right">
                    <p className="font-adamina text-sm sm:text-xl md:text-2xl text-white/90 mb-8 leading-relaxed drop-shadow-lg">
                      Explore new horizons, experience new cultures, and create
                      lasting memories.
                    </p>

                    <Link
                      href="/destinations"
                      className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 font-abel text-lg md:text-xl font-medium px-10 py-5 rounded-xl transition duration-300 transform hover:scale-105 shadow-2xl"
                    >
                      Explore Now →
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
