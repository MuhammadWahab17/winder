"use client";

import { FaCouch, FaHammer, FaDraftingCompass, FaHome } from "react-icons/fa";
import FadeIn from "@/components/FadeIn";

const services = [
  {
    title: "Kitchen Renovation",
    description:
      "Premium cabinetry, stone worktops, and lighting for a refined kitchen.",
    icon: <FaCouch className="w-6 h-6" />,
    tone: "dark",
  },
  {
    title: "Bathroom Remodeling",
    description:
      "Luxury fittings, seamless tiling, and spa-like comfort tailored to you.",
    icon: <FaHammer className="w-6 h-6" />,
    tone: "gold",
  },
  {
    title: "Home Design",
    description:
      "Full-space concepts with layouts, finishes, and styling for modern living.",
    icon: <FaDraftingCompass className="w-6 h-6" />,
    tone: "light",
  },
  {
    title: "Home Design",
    description:
      "Bespoke detailing, premium materials, and turnkey execution you can trust.",
    icon: <FaHome className="w-6 h-6" />,
    tone: "dark",
  },
];

const gallery = [
  "/assets/portfolio/kitchen.png",
  "/assets/portfolio/bedroom.png",
  "/img-1.png",
  "/img-2.png",
  "/assets/portfolio/bedroom.png",
  "/assets/portfolio/kitchen.png",
  "/img-1.png",
  "/assets/profile/img-1.png",
];

export default function ServicesAbout() {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
      <FadeIn className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {services.map((service, index) => {
          const toneStyles = {
            dark: "bg-[#0f1624] text-white",
            gold: "bg-[#c49a41] text-[#1a1d29]",
            light: "bg-white text-[#1a1d29] border border-[#e0ddd6]",
          };
          const toneClass = toneStyles[service.tone];

          return (
            <div
              key={service.title + index}
              className={`${toneClass} rounded-[20px] p-6 shadow-sm`}
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-4 text-lg">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </FadeIn>

      <FadeIn className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#6c6f7a] mb-3">
            Crafting luxury interiors
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1d29] mb-4">
            Luxury renovation with instant pricing clarity
          </h2>
          <p className="text-[#4a4f63] leading-relaxed">
            Tailored interiors crafted to reflect your style with timeless
            elegance, transparent pricing, and seamless execution.
          </p>
          <div className="mt-8">
            <a
              href="/contact-us"
              className="inline-flex items-center justify-between w-48 px-4 py-3 rounded-full border border-[#d8d0bd] bg-white text-sm font-semibold text-[#1a1d29] hover:bg-white/80 transition"
            >
              Contact
              <span className="text-lg leading-none">›</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {gallery.map((img, i) => (
            <div
              key={img + i}
              className="overflow-hidden rounded-[18px] bg-white border border-[#e0ddd6] shadow-sm"
            >
              <img
                src={img}
                alt="Project gallery"
                className="w-full h-28 object-cover"
              />
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

