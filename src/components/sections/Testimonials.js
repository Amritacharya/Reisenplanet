export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-adamina text-3xl md:text-4xl text-gray-900 mb-4">
            100k+ Customer Say Us
          </h2>
          <p className="font-adamina text-lg text-gray-600">
            Join over 100,000 satisfied travelers who have experienced
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <span className="text-8xl text-secondary font-adamina leading-none">“</span>
            </div>

            <h3 className="font-adamina text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight mb-12">
              Booking with this agency was the best decision for our Everest trek! from flights to accommodations!
            </h3>

            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src="/images/traveller.jpg" 
                  alt="Traveller Testimonial"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-adamina text-xl text-gray-900 font-medium">
                 Ghumante Don
                </p>
                <p className="font-adamina text-base text-gray-600">
                  World Traveler
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/testimonials/chitwanTestimonial.png"
                    alt="Happy traveler in Bali"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/testimonials/everestTestimonial.webp"
                    alt="Traveler with luggage"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-12">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/testimonials/paraglidingTestimonial.jpg"
                    alt="Woman enjoying view"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/testimonials/kathmanduTestimonial.jpg"
                    alt="Man on boat"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}