"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import FadeIn from "@/components/FadeIn";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    question: "How long does a full home renovation take?",
    answer: "Typically, a full home renovation takes 3-6 months depending on the scope, size, and customization requirements."
  },
  {
    question: "Do you handle all permits and approvals?",
    answer: "Yes, we manage permits, approvals, and legal requirements, ensuring a smooth, hassle-free process for our clients."
  },
  {
    question: "Can you work within my budget without compromising luxury?",
    answer: "Absolutely. We tailor every project to meet your budget while maintaining high-quality materials and finishes."
  },
  {
    question: "Do you provide 3D visualizations before construction?",
    answer: "Yes, every project includes 3D visualizations so you can see your dream space before work begins."
  },
  {
    question: "Do you source custom furniture and finishes?",
    answer: "We source premium custom furniture and finishes tailored to your style and functional needs."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f3f0ea] px-2 md:px-8 py-16">
      <FadeIn className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1a1d29] mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-[#6c6f7a] max-w-2xl mx-auto">
          We’ve answered the most common questions about our luxury interior design services.
        </p>
      </FadeIn>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <FadeIn
            key={index}
            className="bg-white border border-[#e0ddd6] rounded-2xl shadow-sm overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-5 text-left text-[#1a1d29] font-semibold"
            >
              {faq.question}
              <span className="ml-4 text-[#6c6f7a]">
                {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-5 text-[#4a4f63] border-t border-[#e0ddd6] bg-[#f9f7f2]">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
