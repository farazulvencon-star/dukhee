import Hero from "@/components/home/Hero";
import Specialties from "@/components/home/Specialties";
import Services from "@/components/home/Services";
import Trust from "@/components/home/Trust";
import CareFinder from "@/components/home/CareFinder";
import Partners from "@/components/home/Partners";
import HowItWorks from "@/components/home/HowItWorks";
import AppShowcase from "@/components/home/AppShowcase";
import HealthCardSection from "@/components/home/HealthCardSection";
import BloodCta from "@/components/home/BloodCta";
import Faq from "@/components/home/Faq";
import FounderWords from "@/components/home/FounderWords";
import VideoSection from "@/components/home/VideoSection";
import NursingCare from "@/components/home/NursingCare";
import BloodNetwork from "@/components/home/BloodNetwork";
import HospitalCompanion from "@/components/home/HospitalCompanion";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Specialties />
      <Trust />
      <HowItWorks />
      <VideoSection />
      <AppShowcase />
      <NursingCare />
      <HospitalCompanion />
      <HealthCardSection />
      <CareFinder />
      <BloodCta />
      <BloodNetwork />
      <Partners />
      <FounderWords />
      <Faq />
    </>
  );
}
