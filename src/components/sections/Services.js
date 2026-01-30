import { Plane, Hotel, MapPinned, Stamp } from 'lucide-react';

export default function Services() {
    const services = [
        {
            Icon: Plane,
            title: "Flight Booking",
            description: "Find the best routes and prices with ease for your next adventure.",
        },
        {
            Icon: Hotel,
            title: "Hotel Reservation",
            description: "Stay at handpicked hotels that blend comfort with exceptional hospitality.",
        },
        {
            Icon: MapPinned,
            title: "Tailored Tours",
            description: "Personalized travel experiences designed to match your unique style.",
        },
        {
            Icon: Stamp,
            title: "Visa Assistance",
            description: "Hassle-free visa processing to open doors to your destinations.",
        },
    ];

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Title + Subtitle */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    <h2 className="font-adamina text-3xl sm:text-3xl lg:text-4xl text-gray-900 leading-tight">
                        Step Into Your Gateway to
                        <br />
                        Smooth, Stress-Free, and
                        <br />
                        Seamless Travel
                    </h2>

                    <div className="flex items-center lg:justify-end">
                        <p className="font-adamina text-sm md:text-xl text-gray-700 leading-relaxed max-w-sm">
                            Experience a world of convenience and adventure with our trusted services.
                        </p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
                    {services.map((service) => (
                        <div key={service.title} className="text-left">
                            <div className="mb-8 flex justify-left">
                                <service.Icon className="h-12 w-12" strokeWidth={1.2} />
                            </div>

                            <h3 className="font-adamina text-2xl md:text-2xl text-gray-900 mb-4">
                                {service.title}
                            </h3>

                            <p className="font-adamina text-base md:text-lg text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}