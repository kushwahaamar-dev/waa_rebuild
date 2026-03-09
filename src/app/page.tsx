import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ActivitiesTabs } from "@/components/sections/ActivitiesTabs";
import { StatsBand } from "@/components/sections/StatsBand";
import { CommunityCards } from "@/components/sections/CommunityCards";
import { NFTWidget } from "@/components/sections/NFTWidget";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen bg-light-1">
      <Navbar />
      <Hero />
      <PartnersMarquee />

      <div className="border-t border-dark-1/5">
        <FeatureGrid />
      </div>

      <ActivitiesTabs />
      <StatsBand />
      <Suspense fallback={<div className="py-24" />}>
        <NFTWidget />
      </Suspense>
      <CommunityCards />
      <CTASection />
      <Footer />
    </main>
  );
}
