export default function StepOneProperty({ data, setData, next }) {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#6c6f7a] mb-2">
          Step 1
        </p>
        <h2 className="text-3xl font-bold text-[#1a1d29]">Property Information</h2>
        <p className="text-[#6c6f7a] mt-2">
          Tell us about your space so we can size the estimate accurately.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-8">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-[#1a1d29]">Select Property Type</label>
          <select
            className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
            onChange={(e) => setData({ ...data, propertyType: e.target.value })}
            value={data.propertyType}
          >
            <option value="">Choose one</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Office</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-[#1a1d29]">Total Area (sq.ft)</label>
          <input
            type="number"
            placeholder="e.g., 1800"
            className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
            onChange={(e) => setData({ ...data, area: e.target.value })}
            value={data.area}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-[#1a1d29]">Number of Rooms</label>
          <input
            type="number"
            placeholder="e.g., 3"
            className="p-3 rounded-xl bg-white text-[#1a1d29] border border-[#e0ddd6] focus:border-[#1a1d29] outline-none"
            onChange={(e) => setData({ ...data, rooms: e.target.value })}
            value={data.rooms}
          />
        </div>
      </div>

      <div className="flex justify-end">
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
