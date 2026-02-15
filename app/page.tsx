import HeroSlider from "@/components/sections/HeroSlider";
import ReservationForm from "@/components/sections/ReservationForm";
import AboutSection from "@/components/sections/AboutSection";
import Marquee from "@/components/sections/Marquee";
import MenuGrid from "@/components/sections/MenuGrid";
import MenuHighlight from "@/components/sections/MenuHighlight";
import Gallery from "@/components/sections/Gallery";
import BlogSlider from "@/components/sections/BlogSlider";
import BrandSlider from "@/components/sections/BrandSlider";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <ReservationForm />
      <AboutSection />
      <Marquee />
      <MenuGrid />
      <Gallery />
      <MenuHighlight />
      <BlogSlider />
      <BrandSlider />
    </main>
  );
}
