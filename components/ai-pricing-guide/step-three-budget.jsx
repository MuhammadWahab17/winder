export default function StepThreeBudget({ data, setData, next, back }) {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#6c6f7a] mb-2">
          Step 3
        </p>
        <h2 className="text-3xl font-bold text-[#1a1d29]">Budget & Timeline</h2>
        <p className="text-[#6c6f7a] mt-2">
          Set your target budget and preferred delivery window.
        </p>
      </div>

      <div className="bg-[#f9f7f2] border border-[#e0ddd6] rounded-2xl p-5 mb-6">
        <div className="flex justify-between text-sm text-[#6c6f7a] mb-2">
          <span>PKR 20k</span>
          <span>PKR 200k</span>
        </div>
        <input
          type="range"
          min="20"
          max="200"
          className="w-full accent-[#1a1d29]"
          onChange={(e) => setData({ ...data, budget: e.target.value })}
          value={data.budget}
        />
        <p className="text-[#1a1d29] mt-2 font-semibold">
          Budget: {data.budget || 0} Thousand PKR
        </p>
      </div>

      <select
        className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none w-full"
        onChange={(e) => setData({ ...data, timeline: e.target.value })}
        value={data.timeline}
      >
        <option value="">Preferred Timeline</option>
        <option>1–3 Months</option>
        <option>3–6 Months</option>
        <option>6+ Months</option>
      </select>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
        <button
          onClick={back}
          className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#d7d1c6] text-[#1a1d29] bg-white"
        >
          ← Back
        </button>
        <button
          onClick={next}
          className="w-full sm:w-auto bg-[#1a1d29] text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition"
        >
          View Estimate →
        </button>
      </div>
    </div>
  );
}
