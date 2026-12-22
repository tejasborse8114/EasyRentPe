import type { Metadata } from "next";
import ConceptHero from "@/components/ConceptHero";
import TrustStrip from "@/components/TrustStrip";
import EasyRentPeOrbit from "@/components/EasyRentPeOrbit";
import ConceptFeatureCards from "@/components/ConceptFeatureCards";
import ConceptHowItWorks from "@/components/ConceptHowItWorks";
import ConceptMobileAppSection from "@/components/ConceptMobileAppSection";

export const metadata: Metadata = {
  title: "Easy RentPe — Stop Chasing Rent. Run Your PG on Autopilot.",
  description:
    "Collect rent 3x faster via UPI & cash, onboard tenants with digital signature & selfie verification, and track live occupancy & profit analytics — all in one place.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Easy RentPe — Stop Chasing Rent. Run Your PG on Autopilot.",
    description:
      "Collect rent 3x faster via UPI & cash, onboard tenants with digital signature & selfie verification, and track live occupancy & profit analytics — all in one place.",
    url: "/",
  },
  twitter: {
    title: "Easy RentPe — Stop Chasing Rent. Run Your PG on Autopilot.",
    description:
      "Collect rent 3x faster via UPI & cash, onboard tenants with digital signature & selfie verification, and track live occupancy & profit analytics — all in one place.",
  },
};

export default function HomePage() {
  return (
    <main className="bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      {/* 1. Hero: Manage your PG. Simplify your life. with Dashboard & Mobile Preview */}
      <ConceptHero />

      {/* 2. Trust strip: Security, time savings, mobile access and support */}
      <TrustStrip />

      {/* 3. Easy RentPe Orbital Feature Ecosystem */}
      <EasyRentPeOrbit />

      {/* 4. Feature cards: Digital agreements, guest stays, PDF receipts, Excel/PDF export, Hindi & English */}
      <ConceptFeatureCards />

      {/* 4. How it works: Add property, onboard tenants and manage operations */}
      <ConceptHowItWorks />

      {/* 5. Mobile app section: Dedicated Google Play and Apple App Store download buttons */}
      <ConceptMobileAppSection />
    </main>
  );
}
