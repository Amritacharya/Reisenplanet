import Link from 'next/link';
import { MapPin, Globe, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { destinations } from '@/data/destinations';

export default function Footer() {
  const featuredDestinations = destinations.slice(0, 4);

  return (
    <footer className="bg-primary text-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">

          <div>
            <h3 className="font-adamina text-2xl mb-6">Contact Us</h3>
            <ul className="space-y-4 font-adamina text-lg">
              <li className="flex items-center gap-3">
                <MapPin className="w-6 h-6 flex-shrink-0" />
                Thamel, Kathmandu
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-6 h-6 flex-shrink-0" />
                <Link href="https://www.reisenplanet.com" className="hover:underline">
                  www.reisenplanet.com
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-6 h-6 flex-shrink-0" />
                <Link href="mailto:info@reisenplanet.com" className="hover:underline">
                  info@reisenplanet.com
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-adamina text-2xl mb-6">Explore</h3>
            <ul className="space-y-3 font-adamina text-lg">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/destination" className="hover:underline">Destinations</Link></li>
              <li><Link href="/trekking" className="hover:underline">Trekking Adventures</Link></li>
              <li><Link href="/blogs" className="hover:underline">Blog</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-adamina text-2xl mb-6">Popular Destinations</h3>
            <ul className="space-y-3 font-adamina text-lg">
              {featuredDestinations.map((dest) => (
                <li key={dest.slug}>
                  <Link href={`/destination/${dest.slug}`} className="hover:underline">
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-adamina text-2xl mb-6">Get In Touch</h3>
            <ul className="space-y-3 font-adamina text-lg">
              <li>
                <a href="tel:+9779855055126" className="hover:underline">+977 9855055126</a>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">Plan a Custom Trip</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/20">
          <h3 className="font-adamina text-2xl mb-6">Follow Us</h3>
          <div className="flex items-center gap-8">
            <Link href="#" className="hover:opacity-80 transition">
              <Instagram className="w-8 h-8" />
            </Link>
            <Link href="#" className="hover:opacity-80 transition">
              <Facebook className="w-8 h-8" />
            </Link>
            <Link href="#" className="hover:opacity-80 transition">
              <Linkedin className="w-8 h-8" />
            </Link>
            <Link href="#" className="hover:opacity-80 transition">
              <Twitter className="w-8 h-8" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}