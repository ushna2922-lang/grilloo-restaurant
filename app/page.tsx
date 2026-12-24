import CategoryBar from "@/components/CategoryBar";
import HeroCarousel from "@/components/HeroCarousel";
import CategoryGrid from "@/components/CategoryGrid";
import BestSellers from "@/components/BestSellers";
import TextMarquee from "@/components/TextMarquee";
import FoodExperience from "@/components/FoodExperience";
import DeliverySection from "@/components/DeliverySection";

export default function Home() {
  return (
    <div className="w-full">
      <HeroCarousel />
      <CategoryBar />
      <CategoryGrid />
      <BestSellers />
      <TextMarquee />
      <FoodExperience />
      <DeliverySection />
    </div>
  );
}