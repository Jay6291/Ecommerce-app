import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import BrandMarquee from "../components/brands/BrandMarquee";
import NewArrival from "../components/home/NewArrival";
import CollectionShowcase from "../components/home/CollectionShowcase";
import LookbookSection from "../components/home/LookbookSection";
import Testimonials from "../components/home/Testimonials";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <div className="bg-[#0f0b08] min-h-screen overflow-x-hidden relative">
      {/* Navbar ko hamesha main content layer se alag top par render karein */}
      <Navbar />

      {/* Main container strictly top zero block se start hoga */}
      <main className="w-full mt-0 pt-0 block">
        {/* DARK + GOLD */}
        <HeroSection />

        {/* CREAM */}
        <BrandMarquee />

        {/* DARK */}
        <NewArrival />

        {/* CREAM */}
        <LookbookSection />

        {/* DARK */}
        <CollectionShowcase />

        {/* Testimonials */}
        <Testimonials />

        {/* footer
        <Footer /> */}
      </main>
    </div>
  );
}
