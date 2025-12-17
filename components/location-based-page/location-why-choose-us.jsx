// components/location/LocationWhyChooseUs.jsx

export default function LocationWhyChooseUs({ location }) {
  const points = [
    "Local area expertise",
    "Fast site visits",
    "Trusted material vendors",
    "Transparent pricing",
    "Dedicated project managers",
    "Dedicated project Team",
  ];

  return (
    <section className="bg-primary py-20  px-3 md:px-10 ">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-primary-light text-center mb-8">
          Why Choose Us in {location}
        </h2>

        <ul className="grid md:grid-cols-2 gap-6 text-white/80">
          {points.map((point, i) => (
            <li
              key={i}
              className="bg-primary-light text-dark font-bold rounded-xl p-5"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
