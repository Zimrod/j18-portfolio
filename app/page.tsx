import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import CorporateHero from "@/components/corporate/CorporateHero";
import ProductPortfolio from "@/components/corporate/ProductPortfolio";
import TechnologySection from "@/components/corporate/TechnologySection";
import BusinessServices from "@/components/corporate/BusinessServices";
import DevelopmentModel from "@/components/corporate/DevelopmentModel";
import CorporateContact from "@/components/corporate/CorporateContact";
import GridBackground from "@/components/ui/GridBackground";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
      <GridBackground />
      <Navbar />
      <ScrollToTop />

      <CorporateHero />
      <ProductPortfolio />
      <TechnologySection />
      <BusinessServices />
      <DevelopmentModel />
      <CorporateContact />

      <Footer />
    </main>
  );
}
