import ServiceHero from "@/components/service-page/service-hero";
import ServiceOverview from "@/components/service-page/service-overview";
import ServiceProcess from "@/components/service-page/service-process";
import WhatsIncluded from "@/components/service-page/whats-included";
import ServiceMiniPortfolio from "@/components/service-page/service-mini-portfolio";
import ServiceFAQ from "@/components/service-page/service-faq";
import ServiceCTA from "@/components/service-page/service-cta";


export default function ServicePage() {
 const service = {
  slug: "luxury-interior-design",
  title: "Luxury Interior Design",
  tagline: "Tailored interiors crafted with timeless elegance and precision.",
  heroImage: "/assets/services/hero.png",
  overview: [
    "We create bespoke luxury interiors that blend aesthetics with everyday functionality using premium materials and expert craftsmanship.",
    "Our team manages everything from design strategy to final handover ensuring a seamless luxury experience.",
  ],
  benefits: [
    "Bespoke design solutions",
    "End-to-end project management",
    "Premium materials & finishes",
    "3D visual presentations",
  ],
  audience: [
    "High-end residential clients",
    "Property developers",
    "Luxury commercial owners",
  ],
  includes: [
    "Material quality assurance",
    "Complete design scope",
    "On-site project supervision",
    "Custom furniture",
    "Lighting & space planning",
    "After-service support",
  ],
};


  return (
    <main >
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceProcess service={service}/>
      <WhatsIncluded service={service} />
       <ServiceMiniPortfolio service={service}/>
      <ServiceFAQ service={service}/>
      <ServiceCTA service={service}/>

     
    </main>
  );
}
