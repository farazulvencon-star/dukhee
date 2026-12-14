import Hero from "@/components/home/Hero";
import Specialties from "@/components/home/Specialties";
import Services from "@/components/home/Services";
import Trust from "@/components/home/Trust";
import HowItWorks from "@/components/home/HowItWorks";
import AppShowcase from "@/components/home/AppShowcase";
import HealthCardSection from "@/components/home/HealthCardSection";
import BloodCta from "@/components/home/BloodCta";
import Faq from "@/components/home/Faq";
import FounderWords from "@/components/home/FounderWords";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Specialties />
      <Trust />
      <HowItWorks />
      <AppShowcase />
      <HealthCardSection />
      <BloodCta />
      <FounderWords />
      <Faq />
    </>
  );
}
