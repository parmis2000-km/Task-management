import FeaturesSection from "./FeaturesSection";
import HeroSection from "./HeroSection";
import HomeFooter from "./HomeFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>

      <HomeFooter />
    </div>
  );
}
