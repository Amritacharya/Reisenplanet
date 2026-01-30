"use client";

import { useState } from "react";
import Link from "next/link";
import { Navigation, Mousewheel, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

const destinations = [
  { name: "Chitwan", image: "/images/destinations/chitwan.jpg", slug: "/destination/chitwan" },
  { name: "Pokhara", image: "/images/destinations/pokhara.jpg", slug: "/destination/pokhara" },
  { name: "Lumbini", image: "/images/destinations/lumbini.webp", slug: "/destination/lumbini" },
  { name: "Everest Region", image: "/images/destinations/everest.jpeg", slug: "/destination/everest" },
  { name: "Annapurna", image: "/images/destinations/annapurna.webp", slug: "/destination/annapurna" },
  { name: "Kathmandu", image: "/images/destinations/kathmandu.jpg", slug: "/destination/kathmandu" },
];

export default function PopularDestinations() {
  const [isBeginning, setIsBeginning] = useState(true);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ================= TITLE & NAVIGATION ================= */}
        <div className="relative mb-16 flex items-center justify-center">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2 font-adamina">(Destinations)</p>
            <h2 className="font-adamina text-4xl md:text-5xl text-gray-900">
              Popular Destinations
            </h2>
          </div>

          {/* NAVIGATION ARROWS */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-3">

            {/* LEFT ARROW – ALWAYS IN DOM */}
            <button
              className={`swiper-button-prev-custom w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300
                ${isBeginning
                  ? "bg-secondary opacity-0 pointer-events-none"
                  : "bg-secondary hover:bg-primary opacity-100"
                }`}
            >
              <svg
                className="w-7 h-7 text-white rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* RIGHT ARROW */}
            <button className="swiper-button-next-custom w-14 h-14 bg-secondary rounded-full flex items-center justify-center shadow-xl hover:bg-primary transition duration-300">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

          </div>
        </div>

        {/* ================= SWIPER ================= */}
        <Swiper
          modules={[Navigation, Mousewheel, Keyboard]}
          spaceBetween={40}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          mousewheel={{ forceToAxis: true }}
          keyboard
          grabCursor
          loop={false}
          onSwiper={(swiper) => setIsBeginning(swiper.isBeginning)}
          onSlideChange={(swiper) => setIsBeginning(swiper.isBeginning)}
          className="popular-destinations-swiper"
        >
          {destinations.map((dest) => (
            <SwiperSlide key={dest.name}>
              <Link href={dest.slug}>
                <div className="group">

                  {/* IMAGE */}
                  <div className="mx-8 overflow-hidden rounded-t-3xl shadow-2xl">
                    <img
                      src={dest.image}
                      alt={`${dest.name} - Popular destination in Nepal`}
                      className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* TITLE BAR */}
                  <div className="relative -mt-1">
                    <div className="bg-primary py-7 px-12 rounded-t-2xl">
                      <h3 className="text-white font-adamina text-2xl md:text-3xl text-center font-medium">
                        {dest.name}
                      </h3>
                    </div>
                  </div>

                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
