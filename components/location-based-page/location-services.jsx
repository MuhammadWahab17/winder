import { FaCouch, FaDraftingCompass, FaHammer, FaLightbulb, FaRulerCombined, FaChair } from "react-icons/fa";
import ServiceCard from "@/components/ui-cards/service-card";
const services = [
  {
    title: "Interior Design",
    description: "Tailored interiors crafted to reflect your personality with timeless elegance.",
    icon: <FaCouch className=" w-8 h-8" />,
  },
  {
    title: "Kitchen Design",
    description: "Complete renovation solutions from concept to flawless execution.",
    icon: <FaHammer className=" w-8 h-8" />,
  },
  {
    title: "Bedroom Design",
    description: "From planning to finishing touches, we manage every detail seamlessly.",
    icon: <FaDraftingCompass className=" w-8 h-8" />,
  },
  {
    title: "Home Remodeling",
    description: "Transform your home spaces into functional and beautiful sanctuaries.",
    icon: <FaRulerCombined className=" w-8 h-8" />,
  },
 
];

export default function LocationServices() {
  return (
    <section className="bg-primary py-20  ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl text-center font-bold text-primary-light mb-10">
          Services Available in Your Area
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
