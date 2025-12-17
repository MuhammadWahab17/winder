"use client";
import { useState } from "react";
import StepOneProperty from "./step-one-property";
import StepTwoDesign from "./step-two-design";
import StepThreeBudget from "./step-three-budget";
import PricingResult from "./pricing-result";
import PricingLeadForm from "./pricing-lead-form";    
import FadeIn from "@/components/FadeIn";

export default function AIPricingGuide() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    propertyType: "",
    area: "",
    rooms: "",
    level: "",
    customFurniture: false,
    smartLighting: false,
    budget: 0,
    timeline: "",
  });

  const steps = [
    "Property Info",
    "Design Preferences",
    "Budget & Timeline",
    "Estimate",
    "Proposal",
  ];

  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

  return (
    <section
      id="ai-calculator"
      className="px-3 sm:px-4 md:px-6 py-12 md:py-16 text-[#1a1d29] bg-gradient-to-b from-[#f3f0ea] to-[#e8e3d9]"
    >
      <FadeIn className="text-center mb-8 px-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[#6c6f7a] mb-3">
          Smart Costing
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
          AI Pricing Guide
        </h2>
        <p className="text-[#6c6f7a] max-w-2xl mx-auto text-sm sm:text-base">
          Get an instant, tailored cost range with a few quick inputs. No obligations—just clarity.
        </p>
      </FadeIn>

      {/* Stepper */}
      <FadeIn className="max-w-4xl mx-auto mb-8 sm:mb-10">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          {steps.map((label, idx) => {
            const stepNumber = idx + 1;
            const isActive = stepNumber === step;
            const isDone = stepNumber < step;
            return (
              <div
                key={label}
                className="flex-1 flex items-center gap-3 sm:gap-4"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border transition
                  ${
                    isActive
                      ? "bg-[#1a1d29] text-white border-[#1a1d29] shadow-md"
                      : isDone
                      ? "bg-[#c49a41] text-[#1a1d29] border-[#c49a41]"
                      : "bg-white text-[#6c6f7a] border-[#d7d1c6]"
                  }`}
                >
                  {isDone ? "✓" : stepNumber}
                </div>
                <div className="flex-1">
                  <p
                    className={`text-xs uppercase tracking-[0.2em] ${
                      isActive ? "text-[#1a1d29]" : "text-[#6c6f7a]"
                    }`}
                  >
                    {label}
                  </p>
                </div>
                {stepNumber !== steps.length && (
                  <div className="hidden sm:block h-px bg-[#d7d1c6] flex-1" />
                )}
              </div>
            );
          })}
        </div>
      </FadeIn>

      <FadeIn className="mx-auto bg-white border border-[#e0ddd6] rounded-3xl p-5 sm:p-6 md:p-10 shadow-lg max-w-6xl">
        {step === 1 && <StepOneProperty data={data} setData={setData} next={next} />}
        {step === 2 && <StepTwoDesign data={data} setData={setData} next={next} back={back} />}
        {step === 3 && <StepThreeBudget data={data} setData={setData} next={next} back={back} />}
        {step === 4 && <PricingResult data={data} next={next} />}
        {step === 5 && <PricingLeadForm />}
      </FadeIn>
    </section>
  );
}
