import Image from "next/image";
import Hero from '@/components/sections/Hero';
import PopularDestinations from "@/components/sections/PopularDestinations";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";
import FooterTop from "@/components/sections/FooterTop";
import UpcomingAdventures from "@/components/sections/UpcomingAdventures";
import Tours from "@/components/sections/Tours";
import FAQ from "@/components/sections/FAQ";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/data/business";
import { faqs } from "@/data/faqs";
import { destinations } from "@/data/destinations";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Reisen Planet",
  url: siteUrl,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const destinationsListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: destinations.map((dest, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteUrl}/destination/${dest.slug}`,
    name: dest.name,
  })),
};

export default function Home() {
  return (
  <>
  <JsonLd data={websiteSchema} />
  <JsonLd data={destinationsListSchema} />
  <JsonLd data={faqSchema} />
  <Hero />
  <PopularDestinations />
  <Services />
  <UpcomingAdventures />
  <Testimonials />
  <Tours />
  <FAQ />
  <CallToAction />
  <FooterTop />
  </>
  );
}
