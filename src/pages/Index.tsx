import StickyNav from '@/components/StickyNav';
import HeroSection from '@/components/HeroSection';
import SocialProof from '@/components/SocialProof';
import ProductGrid from '@/components/ProductGrid';
import StorySection from '@/components/StorySection';
import TrustSection from '@/components/TrustSection';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import FloatingCTA from '@/components/FloatingCTA';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StickyNav />
      <CartDrawer />
      <FloatingCTA />
      <main>
        <HeroSection />
        <SocialProof />
        <ProductGrid />
        <StorySection />
        <TrustSection />
        <BookingSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
