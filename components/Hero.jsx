"use client";

import { useState } from "react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import FadeIn from "@/components/FadeIn";

const heroContent = {
  eyebrow: "Premium Interiors",
  title: (
    <>
      Winder and
      <br />
      Stillhaus
    </>
  ),
  description:
    "Luxury renovation with instant price estimates. Crafting magazine-worthy interiors with precision and warmth.",
  primaryCta: {
    label: "View Research",
    href: "#ai-calculator",
  },
  secondaryCta: {
    label: "Portfolio Review",
    href: "/project",
  },
  images: [
    { src: "/assets/portfolio/kitchen.png", alt: "Kitchen project" },
    { src: "/img-1.png", alt: "Interior project" },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "Locations", href: "/location/lahore" },
    { label: "AI Pricing", href: "#ai-calculator" },
    { label: "Portfolio", href: "/project" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Availability", href: "/availability-check" },
    { label: "Contact", href: "/contact-us" },
  ],
  topActions: [
    { label: "Call", href: "tel:+1234567890" },
    { label: "Contact", href: "/contact-us", variant: "filled" },
  ],
};

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerClass = "max-w-7xl mx-auto px-3 sm:px-4 md:px-6";

  return (
    <section className="relative mx-auto h-auto bg-[#f3f0ea] text-[#1a1d29] overflow-hidden py-6 md:py-10 rounded-none">
      <div className={containerClass}>
        {/* Backdrop (mobile menu) */}
        {menuOpen && (
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
          />
        )}

        {/* Top Nav */}
        <header className="relative z-50 flex items-center justify-between text-sm font-medium text-[#4a4f63] mb-6 sm:mb-8 px-0">
          <div className="text-base sm:text-lg font-semibold text-[#1a1d29]">
            Winder and Stilhaus
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {heroContent.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#1a1d29]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={heroContent.topActions[0].href}
              className="hidden sm:inline-flex md:hidden px-4 py-2 rounded-full border border-[#d8d0bd] text-xs sm:text-sm hover:bg-white/60 transition"
            >
              {heroContent.topActions[0].label}
            </a>

            <a
              href={heroContent.topActions[1].href}
              className="hidden md:inline-flex px-4 sm:px-5 py-2 rounded-full bg-[#1a1d29] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition"
            >
              {heroContent.topActions[1].label}
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden flex flex-col justify-between w-8 h-7 p-1.5 rounded-full border border-[#d7d1c6] bg-white/90 text-[#0f1624] shadow-sm relative z-50"
            >
              <span className="w-full h-0.5 bg-current" />
              <span className="w-full h-0.5 bg-current" />
              <span className="w-full h-0.5 bg-current" />
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {menuOpen && (
            <div className="absolute z-50 top-full left-0 w-full bg-white text-[#0f1624] rounded-2xl shadow-lg mt-2 p-4 flex flex-col gap-3 md:hidden">
              {heroContent.navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold hover:text-[#1a1d29]"
                >
                  {link.label}
                </a>
              ))}

              <div className="flex items-center gap-2 pt-2">
                <a
                  href={heroContent.topActions[0].href}
                  className="flex-1 text-center px-4 py-2 rounded-full border border-[#d8d0bd] text-sm font-semibold hover:bg-[#f3f0ea] transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {heroContent.topActions[0].label}
                </a>
                <a
                  href={heroContent.topActions[1].href}
                  className="flex-1 text-center px-4 py-2 rounded-full bg-[#1a1d29] text-white text-sm font-semibold hover:opacity-90 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {heroContent.topActions[1].label}
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-14 items-center">
          <FadeIn className="space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#6c6f7a]">
              {heroContent.eyebrow}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {heroContent.title}
            </h1>

            <p className="text-[#4a4f63] max-w-2xl text-sm sm:text-base leading-relaxed">
              {heroContent.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={heroContent.primaryCta.href}
                className="px-5 sm:px-6 py-3 rounded-full bg-[#1a1d29] text-white text-sm font-semibold hover:opacity-90 transition"
              >
                {heroContent.primaryCta.label}
              </a>
              <a
                href={heroContent.secondaryCta.href}
                className="px-5 sm:px-6 py-3 rounded-full border border-[#d8d0bd] text-sm font-semibold text-[#1a1d29] bg-white hover:bg-white/80 transition"
              >
                {heroContent.secondaryCta.label}
              </a>
            </div>
          </FadeIn>

          {/* Right images */}
          <FadeIn className="relative w-full" transition={{ duration: 0.7 }}>
            <div className="relative w-full max-w-[720px] mx-auto lg:ml-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                {heroContent.images.map((img, idx) => (
                  <img
                    key={img.src + idx}
                    src={img.src}
                    alt={img.alt}
                    className="
                      flex-1 min-w-0
                      h-[300px] sm:h-[340px] md:h-[360px]
                      object-cover rounded-[28px] shadow-lg
                    "
                  />
                ))}
              </div>

              <button className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1a1d29] text-white text-2xl leading-none flex items-center justify-center shadow-lg">
                +
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
