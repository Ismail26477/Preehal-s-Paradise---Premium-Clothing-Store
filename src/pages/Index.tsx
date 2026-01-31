import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import SpecialOffer from "@/components/home/SpecialOffer";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FeaturesSection from "@/components/home/FeaturesSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <CategorySection />
      <FeaturedProducts type="new" />
      <SpecialOffer />
      <FeaturedProducts type="trending" />
      <TestimonialsSection />
    </Layout>
  );
};

export default Index;
