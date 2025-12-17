// components/services/ServiceFAQ.jsx
"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function ServiceFAQ() {
  const faqs = [
    {
      question: "How long does a luxury interior project take?",
      answer:
        "Most luxury interior projects take between 6–12 weeks depending on size and customization.",
    },
    {
      question: "Do you provide 3D design previews?",
      answer:
        "Yes, detailed 3D visualizations are included before execution begins.",
    },
    {
      question: "Do you manage civil and MEP work?",
      answer:
        "Yes, we provide complete turnkey execution including civil, electrical and plumbing.",
    },
    {
      question: "Is custom furniture included?",
      answer:
        "Yes, custom furniture design and production is part of our service.",
    },
    {
      question: "Do you offer post-handover support?",
      answer:
        "Absolutely, we provide after-service support and warranty coverage.",
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <section className="bg-primary py-20 px-3 md:px-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-primary-light text-center mb-10">
          Service FAQs
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-primary-light rounded-2xl">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center p-5 text-left text-dark font-medium"
              >
                {faq.question}
                {open === i ? <FaChevronUp /> : <FaChevronDown />}
              </button>

              {open === i && (
                <div className="p-5 pt-0 text-dark text-sm">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
