import AnalyticsTracker from "@/components/AnalyticsTracker";
import CompanyProfile from "@/components/CompanyProfile";
import CostEstimator from "@/components/CostEstimator";
import FloatingConcierge from "@/components/FloatingConcierge";
import HeroCarousel from "@/components/HeroCarousel";
import InquiryForm from "@/components/InquiryForm";
import LocationFooter from "@/components/LocationFooter";
import MaterialMatrix from "@/components/MaterialMatrix";
import MobileStickyBar from "@/components/MobileStickyBar";
import Navbar from "@/components/Navbar";
import NeighborhoodHubs from "@/components/NeighborhoodHubs";
import ProjectsPortfolio from "@/components/ProjectsPortfolio";
import ServicesGrid from "@/components/ServicesGrid";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <AnalyticsTracker />
      <Navbar />
      <HeroCarousel />
      <CompanyProfile />
      <ProjectsPortfolio />
      <ServicesGrid />
      <CostEstimator />
      <MaterialMatrix />
      <NeighborhoodHubs />
      <InquiryForm />
      <LocationFooter />
      <MobileStickyBar />
      <FloatingConcierge />
    </main>
  );
}
