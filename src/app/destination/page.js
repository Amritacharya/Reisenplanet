import { 
  Mountain, 
  MapPin, 
  Leaf, 
  Footprints,
  Sunrise 
} from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: "Pokhara",
    region: "Gandaki Province",
    image: "/images/destinations/pokhara.jpg",
    description: "Lakes, caves, world peace pagoda & breathtaking Annapurna views",
    highlights: ["Phewa Lake", "Paragliding", "Sarangkot Sunrise"],
    badge: "Most Popular"
  },
  {
    id: 2,
    name: "Everest Region",
    region: "Province No. 1",
    image: "/images/destinations/everest.jpeg",
    description: "Home of the world's highest peak – Mt. Everest (8,848m)",
    highlights: ["Everest Base Camp", "Kala Patthar", "Namche Bazaar"],
    badge: "Bucket List"
  },
  {
    id: 3,
    name: "Chitwan National Park",
    region: "Bagmati Province",
    image: "/images/destinations/everest.jpeg", // ← consider changing to chitwan.jpg ?
    description: "Jungle safaris, rhinos, tigers & Tharu culture",
    highlights: ["Jeep Safari", "Canoe Ride", "Elephant Breeding Center"],
    badge: "Wildlife"
  },
  {
    id: 4,
    name: "Lumbini",
    region: "Lumbini Province",
    image: "/images/destinations/lumbini.webp",
    description: "Birthplace of Lord Buddha – World Heritage Site",
    highlights: ["Maya Devi Temple", "Monasteries", "Sacred Garden"],
    badge: "Spiritual"
  },
  {
    id: 5,
    name: "Upper Mustang",
    region: "Gandaki Province",
    image: "/images/destinations/upper.webp",
    description: "Forbidden kingdom with Tibetan culture & dramatic landscapes",
    highlights: ["Lo Manthang", "Muktinath Temple", "Cave monasteries"],
    badge: "Restricted Area"
  },
  {
    id: 6,
    name: "Langtang Valley",
    region: "Bagmati Province",
    image: "/images/destinations/langtang.webp",
    description: "Tamang heritage, glaciers & beautiful alpine scenery",
    highlights: ["Kyanjin Gompa", "Tserko Ri", "Langtang Lirung"],
    badge: "Trekking"
  },
];

export default function Destinations() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-teal-50">
      {/* Header - updated color */}
      <div className="relative bg-[#2e4f1f] text-white overflow-hidden">
        {/* Optional: very subtle texture/noise overlay */}
        <div className="absolute inset-0 opacity-15 bg-[url('/pattern-leaves.svg')] bg-repeat pointer-events-none"></div>
        
        {/* Optional: very soft radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none"></div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 text-emerald-200/90">
              <Leaf className="h-5 w-5" />
              <span className="text-sm md:text-base font-medium tracking-wide">Discover Nepal</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Explore Nepal's
              <span className="block text-emerald-300/90">Most Beautiful Destinations</span>
            </h1>
            
            <p className="text-lg md:text-xl text-emerald-100/85 max-w-2xl">
              From Himalayan giants to lush jungles and sacred sites — 
              experience the diversity that makes Nepal unforgettable.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content - unchanged */}
      <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {destinations.map((dest) => (
            <div 
              key={dest.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-emerald-100 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {dest.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-semibold shadow-md">
                      {dest.badge}
                    </span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-1.5 text-sm mb-2">
                    <MapPin size={16} />
                    <span>{dest.region}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {dest.highlights.slice(0, 3).map((highlight, i) => (
                      <span 
                        key={i}
                        className="text-xs bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-emerald-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {dest.name}
                </h3>
                
                <p className="text-black-700/80 mb-4 flex-grow">
                  {dest.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-emerald-100">
                  <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
                    <Footprints size={16} />
                    <span>Explore</span>
                  </div>
                  
                  <button className="text-emerald-700 hover:text-emerald-900 font-medium text-sm flex items-center gap-1 transition-colors">
                    View Packages
                    <Sunrise size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 md:mt-24 text-center">
          <div className="inline-block p-1 bg-gradient-to-r from-emerald-700 to-teal-700 rounded-full">
            <button className="px-10 py-5 bg-white rounded-full text-emerald-900 font-semibold text-lg hover:bg-emerald-50 transition-colors shadow-lg">
              Plan Your Nepal Adventure →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}