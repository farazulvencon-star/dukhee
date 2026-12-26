import Hero from "./Hero";
import Specialties from "./Specialties";
import Services from "./Services";
import Trust from "./Trust";
import CareFinder from "./CareFinder";
import Partners from "./Partners";
import HowItWorks from "./HowItWorks";
import AppShowcase from "./AppShowcase";
import HealthCardSection from "./HealthCardSection";
import BloodCta from "./BloodCta";
import Faq from "./Faq";
import FounderWords from "./FounderWords";
import VideoSection from "./VideoSection";
import NursingCare from "./NursingCare";
import BloodNetwork from "./BloodNetwork";
import HospitalCompanion from "./HospitalCompanion";

import type { Lang } from "@/lib/i18n";

// The home page, in either language (English at "/", Bengali at "/bn").
export default function HomePage({ lang, userName = null }: { lang: Lang; userName?: string | null }) {
  return (
    <>
      <Hero lang={lang} userName={userName} />
      <Services lang={lang} />
      <Specialties lang={lang} />
      <Trust lang={lang} />
      <HowItWorks lang={lang} />
      <VideoSection lang={lang} />
      <AppShowcase lang={lang} />
      <NursingCare lang={lang} />
      <HospitalCompanion lang={lang} />
      <HealthCardSection lang={lang} />
      <CareFinder lang={lang} />
      <BloodCta lang={lang} />
      <BloodNetwork lang={lang} />
      <Partners lang={lang} />
      <FounderWords lang={lang} />
      <Faq lang={lang} />
    </>
  );
}
