// components/testimonials/TrustBoosters.jsx

const boosters = [
  { value: "500+", label: "Happy Clients" },
  { value: "10+", label: "Years Experience" },
  { value: "1000+", label: "Projects Delivered" },
];

export default function TrustBoosters() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
      {boosters.map((item, i) => (
        <div
          key={i}
          className="bg-white border border-[#e0ddd6] p-6 sm:p-8 rounded-2xl text-center shadow-[0_14px_40px_-30px_rgba(0,0,0,0.35)]"
        >
          <h3 className="text-3xl font-bold text-[#1a1d29]">
            {item.value}
          </h3>
          <p className="text-[#4a4f63] mt-2 text-sm sm:text-base">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
