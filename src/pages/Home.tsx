import Preloader from '@/components/Preloader';
import ScrollToTop from '@/components/ScrollToTop';
import CookieConsent from '@/components/CookieConsent';
import GrainOverlay from '@/components/GrainOverlay';
import ScrollProgress from '@/components/ScrollProgress';
import CursorGlow from '@/components/CursorGlow';
import CustomCursor from '@/components/CustomCursor';
import FloatingButton from '@/components/FloatingButton';
import Navigation from '@/sections/Navigation';
import HeroSection from '@/sections/HeroSection';
import FeaturedSection from '@/sections/FeaturedSection';
import AboutSection from '@/sections/AboutSection';
import MenuSection from '@/sections/MenuSection';
import CommunitySection from '@/sections/CommunitySection';
import EventsSection from '@/sections/EventsSection';
import GallerySection from '@/sections/GallerySection';
import HoursSection from '@/sections/HoursSection';
import DeliverySection from '@/sections/DeliverySection';
import ReviewsSection from '@/sections/ReviewsSection';
import FAQSection from '@/sections/FAQSection';
import CareersSection from '@/sections/CareersSection';
import InstagramShowcase from '@/sections/InstagramShowcase';
import NewsletterSection from '@/sections/NewsletterSection';
import LocationSection from '@/sections/LocationSection';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF8F4]">
      <Preloader />
      <GrainOverlay />
      <ScrollProgress />
      <CursorGlow />
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <FeaturedSection />
        <AboutSection />
        <MenuSection />
        <CommunitySection />
        <EventsSection />
        <GallerySection />
        <HoursSection />
        <DeliverySection />
        <ReviewsSection />
        <FAQSection />
        <CareersSection />
        <InstagramShowcase />
        <NewsletterSection />
        <LocationSection />
      </main>
      <Footer />
      <FloatingButton />
      <ScrollToTop />
      <CookieConsent />
    </div>
  );
}
