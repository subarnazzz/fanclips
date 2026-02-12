import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import HowItWorks from "@/components/HowItWorks";
import ReframingGallery from "@/components/ReframingGallery";
import Comparison from "@/components/Comparison";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="about">
        <Introduction />
      </div>
      <HowItWorks />
      <ReframingGallery />

      <Features />
      <Comparison />
      <CTA />
      <Footer />
    </main>
  );
}
