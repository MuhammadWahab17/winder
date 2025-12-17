"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import TrustBoosters from "@/components/location-based-page/testimonials/trust-booster";
import FadeIn from "@/components/FadeIn";

const testimonials = [
  {
    name: "Ali Khan",
    location: "DHA Lahore",
    property: "5 Marla House Renovation",
    rating: 5,
    message:
      "Lux Interiors transformed my home into a magazine-worthy space. Their detailing, premium finishing, and professionalism are unmatched!",
    image: "/assets/profile/img-1.png",
  },
  {
    name: "Hamza Mehmood",
    location: "Bahria Town",
    property: "Office Interior Design",
    rating: 4,
    message:
      "Super elegant and modern workspace transformation. The ambiance is warm, creative, and highly productive now.",
    image: "/assets/profile/img-1.png",
  },
  {
    name: " Ahmed",
    location: "Gulberg",
    property: "Luxury Apartment Decor",
    rating: 5,
    message:
      "Their minimal and luxury design language is outstanding. Every corner feels premium and beautifully crafted.",
    image: "/assets/profile/img-1.png",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);

  // ⭐ Auto Sliding
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(timer);
  }, [index]);

  // ⭐ Mobile Swipe Support
  const handleTouchStart = (e) => {
    containerRef.current.startX = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = containerRef.current.startX - endX;

    if (diff > 50) nextSlide(); // swipe left
    if (diff < -50) prevSlide(); // swipe right
  };

  return (
    <section className="bg-gradient-to-b from-[#f3f0ea] to-[#e8e3d9] text-[#0f1624] px-4 md:px-10 py-24 relative overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-64 h-64 bg-[#c49a41]/10 blur-3xl rounded-full -left-10 top-10" />
        <div className="absolute w-64 h-64 bg-[#1a1d29]/10 blur-3xl rounded-full -right-10 bottom-10" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <FadeIn className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-[#6c6f7a] mb-2">
            Client Confidence
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f1624]">
            What Our Clients Say
          </h2>
          <p className="text-[#4a4f63] mt-3 max-w-2xl mx-auto">
            Results-focused partnerships delivering luxury interiors on time, on budget, and on brand.
          </p>
        </FadeIn>

        <FadeIn className="relative flex flex-col items-center">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="w-full max-w-5xl min-h-[380px] bg-white border border-[#d8d0bd] rounded-[32px] shadow-[0_30px_90px_-45px_rgba(0,0,0,0.45)] p-8 md:p-12 grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-12"
          >
            {/* Left content */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0f1624] text-white flex items-center justify-center text-xl font-bold">
                  “
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#6c6f7a]">
                    {testimonials[index].location}
                  </p>
                  <p className="text-xs text-[#6c6f7a]">
                    {testimonials[index].property}
                  </p>
                </div>
              </div>

              <p className="text-xl md:text-[22px] text-[#1f2535] leading-relaxed">
                {testimonials[index].message}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#0f1624]">
                    {testimonials[index].name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                      <span key={i} className="text-[#c49a41] text-xl">★</span>
                    ))}
                    <span className="text-sm text-[#6c6f7a] ml-1">4.9/5</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 rounded-full bg-[#f3f0ea] text-sm text-[#0f1624] border border-[#d7d1c6]">
                    On-time Delivery
                  </div>
                  <div className="px-4 py-2 rounded-full bg-[#0f1624] text-sm text-white">
                    Premium Finish
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-2 w-28 rounded-full bg-[#e8e3d9] overflow-hidden">
                  <div className="h-full w-24 bg-[#c49a41]" />
                </div>
                <p className="text-sm text-[#6c6f7a]">97% client satisfaction</p>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-6 bg-gradient-to-br from-[#f7f4ed] to-[#e8e3d9] rounded-[28px]" />
              <div className="relative overflow-hidden rounded-[24px] shadow-xl bg-[#e8e3d9] h-full min-h-[260px] w-full">
                <img
                  src={testimonials[index].image}
                  alt="Client project"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-8 bg-white border border-[#d7d1c6] shadow-lg px-4 py-2 rounded-full text-sm font-semibold text-[#0f1624] flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-[#c49a41]" />
                Verified Client
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col items-center gap-4 mt-10">
            <div className="flex justify-center gap-3">
              <button
                onClick={prevSlide}
                className="px-6 py-3 border border-[#c9c5bc] text-[#0f1624] font-semibold rounded-full bg-white hover:shadow transition"
              >
                ← Prev
              </button>

              <button
                onClick={nextSlide}
                className="px-6 py-3 bg-[#0f1624] text-white font-semibold rounded-full hover:opacity-90 transition"
              >
                Next →
              </button>
            </div>

            <div className="flex justify-center gap-3">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition ${
                    i === index ? "bg-[#0f1624]" : "bg-[#c9c5bc]"
                  }`}
                />
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn className="mt-14">
          <TrustBoosters />
        </FadeIn>
      </div>
    </section>
  );
}
