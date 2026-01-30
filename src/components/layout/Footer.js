import Link from 'next/link';
import { MapPin, Globe, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {/* Contact Us */}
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

          {/* Company */}
          <div>
            <h3 className="font-adamina text-2xl mb-6">Company</h3>
            <ul className="space-y-3 font-adamina text-lg">
              <li><Link href="/about" className="hover:underline">About Us</Link></li>
              <li><Link href="/community-blog" className="hover:underline">Community Blog</Link></li>
              <li><Link href="/careers" className="hover:underline">Jobs & Careers</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-adamina text-2xl mb-6">Services</h3>
            <ul className="space-y-3 font-adamina text-lg">
              <li><Link href="/tour-guide" className="hover:underline">Tour Guide</Link></li>
              <li><Link href="/tour-booking" className="hover:underline">Tour Booking</Link></li>
              <li><Link href="/hotel-booking" className="hover:underline">Hotel Booking</Link></li>
              <li><Link href="/ticket-booking" className="hover:underline">Ticket Booking</Link></li>
              <li><Link href="/rental-services" className="hover:underline">Rental Services</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-adamina text-2xl mb-6">Resources</h3>
            <ul className="space-y-3 font-adamina text-lg">
              <li><Link href="/blog" className="hover:underline">Blog</Link></li>
              <li><Link href="/faqs" className="hover:underline">FAQs</Link></li>
              <li><Link href="/terms" className="hover:underline">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:underline">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Follow Us + Social Icons */}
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