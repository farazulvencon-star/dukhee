import Hero from "@/components/home/Hero";
import SearchBox from "@/components/home/SearchBox";
import Specialties from "@/components/home/Specialties";
import Services from "@/components/home/Services";
import Trust from "@/components/home/Trust";
import HowItWorks from "@/components/home/HowItWorks";
import HealthCardSection from "@/components/home/HealthCardSection";
import BloodCta from "@/components/home/BloodCta";
import Faq from "@/components/home/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchBox />
      <Specialties />
      <Services />
      <Trust />
      <HowItWorks />
      <HealthCardSection />
      <BloodCta />
      <Faq />
    </>
  );
}
