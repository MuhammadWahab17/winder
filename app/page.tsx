import HeroSection from "@/components/Hero";
import FooterSection from "@/components/Footer";
import AiPricingGuide from "@/components/ai-pricing-guide/pricing-layout";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/Faq";
import BlogLayout from "@/components/blog/blog-layout";
import ServicesAbout from "@/components/Services";

const Page = () => {
  return (
    <main className="bg-[#f3f0ea] min-h-screen">
      {/* Hero + Nav from dedicated component */}
      <HeroSection />

      {/* Services and About blocks */}
      <ServicesAbout />

      {/* Remaining sections on dark stage */}
      <div className="">
        <div className="">
          <AiPricingGuide />
          <Testimonials />
          <FAQSection />
          <BlogLayout />
        </div>
      </div>

      <FooterSection />
    </main>
  );
};

export default Page;
