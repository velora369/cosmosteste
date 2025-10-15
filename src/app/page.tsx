import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { DiscoverSection } from "@/components/DiscoverSection";
import { ExtensionsSection } from "@/components/ExtensionsSection";
import { GallerySection } from "@/components/GallerySection";
import { CurateSection } from "@/components/CurateSection";
import { AITaggingSection } from "@/components/AITaggingSection";
import { SearchSection } from "@/components/SearchSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { MobileSection } from "@/components/MobileSection";
import { BrandsSection } from "@/components/BrandsSection";
import { SignupSection } from "@/components/SignupSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0d0d0d] text-white overflow-x-hidden">
      <Header />
      <Hero />
      <DiscoverSection />
      <ExtensionsSection />
      <GallerySection />
      <CurateSection />
      <AITaggingSection />
      <SearchSection />
      <WelcomeSection />
      <MobileSection />
      <BrandsSection />
      <SignupSection />
      <Footer />
    </main>
  );
}
