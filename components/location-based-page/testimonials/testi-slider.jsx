"use client";

import { useEffect, useRef, useState } from "react";
import TestimonialCard from "@/components/location-based-page/testimonials/testi-card";
import {testimonials} from "@/components/location-based-page/testimonials/testi-data";


export default function TestimonialsSlider({location}) {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Swipe support
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    if (startX.current - endX > 50) next();
    if (endX - startX.current > 50) prev();
  };

  const next = () =>
    setIndex((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section className="bg-primary-light py-24  px-3 md:px-10  text-center">
      <h2 className="text-4xl font-bold text-primary mb-12">
        What Our Clients Say's in {location}
      </h2>

      {/* Slider */}
      <div
        className="relative overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <TestimonialCard data={testimonials[index]} />

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-primary text-white border border-accent px-4 py-2 rounded-full"
        >
          ‹
        </button>

        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white border border-accent px-4 py-2 rounded-full"
        >
          ›
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-primary" : "bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
