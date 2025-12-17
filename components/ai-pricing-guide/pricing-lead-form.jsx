export default function PricingLeadForm() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#6c6f7a] mb-2">
          Step 5
        </p>
        <h2 className="text-3xl font-bold text-[#1a1d29]">Detailed Proposal</h2>
        <p className="text-[#6c6f7a] mt-2">
          Share your details to receive a tailored proposal and consultation slot.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-6">
        <input
          className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
          placeholder="Full Name"
        />
        <input
          className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
          placeholder="Email"
        />
        <input
          className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
          placeholder="Phone"
        />
        <input
          className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
          placeholder="City"
        />
      </div>

      <button className="w-full sm:w-auto bg-[#1a1d29] text-white px-10 py-4 rounded-full font-semibold hover:opacity-90 transition">
        Submit & Get Proposal →
      </button>
    </div>
  );
}
