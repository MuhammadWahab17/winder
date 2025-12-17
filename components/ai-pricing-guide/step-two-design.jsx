export default function StepTwoDesign({ data, setData, next, back }) {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#6c6f7a] mb-2">
          Step 2
        </p>
        <h2 className="text-3xl font-bold text-[#1a1d29]">Design Preferences</h2>
        <p className="text-[#6c6f7a] mt-2">
          Select your finish level and optional upgrades.
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <select
          className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none w-full"
          onChange={(e) => setData({ ...data, level: e.target.value })}
          value={data.level}
        >
          <option value="">Select Design Level</option>
          <option>Standard</option>
          <option>Premium</option>
          <option>Luxury</option>
        </select>

        <label className="text-[#1a1d29] flex items-center gap-3">
          <input
            type="checkbox"
            className="accent-[#1a1d29] w-4 h-4"
            onChange={(e) => setData({ ...data, customFurniture: e.target.checked })}
            checked={data.customFurniture}
          />
          Custom Furniture
        </label>

        <label className="text-[#1a1d29] flex items-center gap-3">
          <input
            type="checkbox"
            className="accent-[#1a1d29] w-4 h-4"
            onChange={(e) => setData({ ...data, smartLighting: e.target.checked })}
            checked={data.smartLighting}
          />
          Smart Lighting
        </label>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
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
          Next →
        </button>
      </div>
    </div>
  );
}
