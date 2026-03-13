import StickyNav from '@/components/StickyNav';
import HeroSection from '@/components/HeroSection';
import SocialProof from '@/components/SocialProof';
import ProductGrid from '@/components/ProductGrid';
import StorySection from '@/components/StorySection';
import TrustSection from '@/components/TrustSection';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StickyNav />
      <CartDrawer />
      <main>
        <HeroSection />
        <SocialProof />
        <ProductGrid />
        <StorySection />
        <TrustSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
