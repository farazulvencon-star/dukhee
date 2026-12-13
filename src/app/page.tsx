import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SearchBox from "@/components/SearchBox";
import Services from "@/components/Services";
import HealthCard from "@/components/HealthCard";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SearchBox />
        <Services />
        <HealthCard />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
