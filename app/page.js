import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import SocialProofBar from "@/components/SocialProofBar";
import ExperiencesSection from "@/components/ExperiencesSection";
import PackagesSection from "@/components/PackagesSection";
import FounderSection from "@/components/FounderSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GroupsSection from "@/components/GroupsSection";
import CtaBanner from "@/components/CtaBanner";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <MarqueeBanner />
        <SocialProofBar />
        <ExperiencesSection />
        <PackagesSection />
        <TestimonialsSection />
        <FounderSection />
        <GallerySection />
        <GroupsSection />
        <CtaBanner />
        <BookingSection />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
