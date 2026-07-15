import React from "react";
import {MapPin, Phone, Mail} from 'lucide-react'
export default function ContactSection() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Let’s Start Your Journey
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions or need help planning your next adventure? 
            Our team is here to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          

          <div className="space-y-10">

            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 text-xl">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Office Address
                  </h4>
                  <p className="text-gray-600">
                    Thamel, Kathmandu
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600 text-xl">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Call Us
                  </h4>
                  <a
                    href="tel:+9779855055126"
                    className="text-gray-600 hover:text-blue-600 transition"
                  >
                    +977-9855055126
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 text-xl">
                  <Mail />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Email
                  </h4>
                  <a
                    href="mailto:reisenplanet@gmail.com"
                    className="text-gray-600 hover:text-blue-600 transition"
                  >
                    reisenplanet@gmail.com
                  </a>
                </div>
              </div>

            </div>

            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
              <iframe
                title="Office Location Map"
                className="w-full h-[350px] border-0"
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7947.165992840446!2d85.30252922407647!3d27.71500835901787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fcb77fd4bd%3A0x58099b1deffed8d4!2sThamel%2C%20Kathmandu%2044600!5e1!3m2!1sen!2snp!4v1779118878224!5m2!1sen!2snp"
              />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl shadow-xl p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Send Us a Message
            </h3>

            <form className="space-y-6">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                >
                  <option>Booking Inquiry</option>
                  <option>Customer Support</option>
                  <option>Custom Trip Planning</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2f4f1f] text-white py-4 rounded-xl font-semibold text-lg transition shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
