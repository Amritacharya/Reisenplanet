import Image from "next/image";

export default function CallToAction() {
  return (
    <section className="relative w-full bg-primary pb-16 mt-30 overflow-visible">
      
      {/* LEFT FLOATING IMAGE */}
      <div className="absolute left-0 top-0 w-full lg:w-1/2 
                      -translate-y-24 md:-translate-y-32 lg:-translate-y-40">
        <div className="relative h-[300px] sm:h-[380px] md:h-[460px] lg:h-[450px]
                        overflow-hidden rounded-r-3xl">
          <Image
            src="/images/mountain.jpg"
            alt="Adventure Mountain"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* CONTENT GRID */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2">
        
        {/* spacer column for image */}
        <div />

        {/* RIGHT CONTENT – stays inside background */}
        <div className="flex flex-col justify-start px-6 sm:px-8 lg:px-12 py-12 text-white">
          <h2 className="text-3xl sm:text-4xl lg:text-3xl font-adamina leading-tight">
            Adventure is calling – are <br className="hidden sm:block" />
            you ready?
          </h2>

          <p className="mt-5 text-base sm:text-lg text-white/90 max-w-lg font-adamina">
            Get ready to remark on unforgettable journeys with us.
            Whether you’re seeking thrilling adventures, relaxing escapes.
          </p>

          <div className="mt-8">
            <button className="rounded-full bg-white px-8 py-3 text-base font-medium text-[#2f4f1f] transition hover:bg-gray-100 font-adamina">
              Explore Our Tours
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
