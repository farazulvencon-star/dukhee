import Hero from "@/components/home/Hero";
import SearchBox from "@/components/home/SearchBox";
import Services from "@/components/home/Services";
import HowItWorks from "@/components/home/HowItWorks";
import HealthCardSection from "@/components/home/HealthCardSection";
import BloodCta from "@/components/home/BloodCta";
import Faq from "@/components/home/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchBox />
      <Services />
      <HowItWorks />
      <HealthCardSection />
      <BloodCta />
      <Faq />
    </>
  );
}
