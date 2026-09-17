import React from "react";
import {MapPin, Phone, Mail} from 'lucide-react'
import JsonLd from "@/components/JsonLd";
import ContactForm from "@/components/sections/ContactForm";
import { business, siteUrl } from "@/data/business";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Reisen Planet in Thamel, Kathmandu to plan your Nepal trekking or tour package. Call, WhatsApp or send us a message.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Reisen Planet",
    description: "Plan your Nepal trekking or tour package — call, WhatsApp or message us.",
    url: `${siteUrl}/contact`,
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Reisen Planet",
  url: `${siteUrl}/contact`,
  about: {
    "@type": "TravelAgency",
    name: business.name,
    telephone: business.telephone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      ...business.address,
    },
  },
};

export default function ContactSection() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-10 px-6">
      <JsonLd data={contactPageSchema} />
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
                    href={`mailto:${business.email}`}
                    className="text-gray-600 hover:text-blue-600 transition"
                  >
                    {business.email}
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

            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
}
