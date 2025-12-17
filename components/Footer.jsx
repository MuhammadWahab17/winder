"use client";

import React from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const FooterSection = () => {
  return (
    <footer className="relative bg-gradient-to-b from-[#f3f0ea] to-[#e8e3d9] text-[#0f1624] px-4 md:px-10 pt-16 pb-10 overflow-hidden border-t border-[#e0ddd6]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-72 h-72 bg-[#c49a41]/12 blur-3xl rounded-full -left-10 top-6" />
        <div className="absolute w-72 h-72 bg-[#0f1624]/10 blur-3xl rounded-full -right-10 bottom-6" />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 relative grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr_1fr] gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Winder & Stilhaus</h3>
          <p className="text-[#4a4f63] leading-relaxed">
            Luxury interiors crafted with precision, transparency, and on-time delivery across every project.
          </p>
          <div className="flex gap-4 text-[#6c6f7a]">
            <Link href="#" className="hover:text-[#0f1624] transition">
              <FaFacebookF />
            </Link>
            <Link href="#" className="hover:text-[#0f1624] transition">
              <FaInstagram />
            </Link>
            <Link href="#" className="hover:text-[#0f1624] transition">
              <FaTwitter />
            </Link>
            <Link href="#" className="hover:text-[#0f1624] transition">
              <FaLinkedinIn />
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-lg font-semibold">Company</h4>
          <ul className="space-y-2 text-[#4a4f63]">
            <li><Link href="/" className="hover:text-[#0f1624] transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-[#0f1624] transition">About</Link></li>
            <li><Link href="/service/interior" className="hover:text-[#0f1624] transition">Services</Link></li>
            <li><Link href="/project" className="hover:text-[#0f1624] transition">Portfolio</Link></li>
            <li><Link href="/blog" className="hover:text-[#0f1624] transition">Blog</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-lg font-semibold">Support</h4>
          <ul className="space-y-2 text-[#4a4f63]">
            <li><Link href="/contact-us" className="hover:text-[#0f1624] transition">Contact</Link></li>
            <li><Link href="/availability-check" className="hover:text-[#0f1624] transition">Availability</Link></li>
            <li><Link href="/location/lahore" className="hover:text-[#0f1624] transition">Locations</Link></li>
            <li><Link href="/privacy" className="hover:text-[#0f1624] transition">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#0f1624] transition">Terms</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-semibold">Stay Updated</h4>
          <p className="text-[#4a4f63]">
            Get design insights, launch news, and invites to private previews.
          </p>
          <div className="flex bg-white border border-[#e0ddd6] rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 bg-transparent text-[#0f1624] placeholder:text-[#6c6f7a] outline-none"
            />
            <button className="px-5 py-3 bg-[#c49a41] text-white font-semibold hover:opacity-90 transition">
              Subscribe
            </button>
          </div>
          <div className="text-[#6c6f7a] text-sm space-y-1">
            <p>+123 456 7890</p>
            <p>hello@luxuryinteriors.com</p>
            <p>123 Luxury Ave, City</p>
          </div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto mt-12 pt-6 border-t border-[#e0ddd6] flex flex-col md:flex-row items-center justify-between gap-4 text-[#6c6f7a] text-sm">
        <p>© 2025 Winder & Stilhaus. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/terms" className="hover:text-[#0f1624] transition">Terms</Link>
          <Link href="/privacy" className="hover:text-[#0f1624] transition">Privacy</Link>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
