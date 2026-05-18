"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="lg:py-0 py-12"> 
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          <img
            src="/images/hero.jpg"
            alt="Trekker overlooking Himalayan mountains"
            className="w-full h-[420px] sm:h-[520px] md:h-[620px] lg:h-[670px] object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent pt-20 pb-12">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">

                {/* Heading */}
                <div>
                  <h1 className="font-adamina text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-tight drop-shadow-2xl">
                    Let’s Explore Destinations You’ve Only Imagined.
                  </h1>
                </div>

                {/* Description + Button */}
                <div className="flex justify-start md:justify-end">
                  <div className="max-w-md text-left md:text-right">
                    <p className="font-adamina text-base sm:text-lg md:text-xl text-white/90 mb-6 leading-relaxed drop-shadow-lg">
                      Explore new horizons, experience new cultures, and create lasting memories.
                    </p>

                    <Link
                      href="/destinations"
                      className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 font-abel text-base sm:text-lg md:text-xl font-medium px-8 sm:px-10 py-3 sm:py-4 rounded-xl transition duration-300 transform hover:scale-105 shadow-2xl"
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