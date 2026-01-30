import Image from "next/image";
import Hero from '@/components/sections/Hero';
import PopularDestinations from "@/components/sections/PopularDestinations";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";
import FooterTop from "@/components/sections/FooterTop";
import UpcomingAdventures from "@/components/sections/UpcomingAdventures";
import Tours from "@/components/sections/Tours";
export default function Home() {
  return (
  <>
  <Hero />
  <PopularDestinations />
  <Services />
   <UpcomingAdventures />
  <Testimonials />
  <Tours />
  <CallToAction />
  <FooterTop />
  </>
  );
}
