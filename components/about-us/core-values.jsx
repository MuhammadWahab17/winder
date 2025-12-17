// components/about/CoreValues.jsx

const values = [
  {
    title: "Quality",
    desc: "We never compromise on craftsmanship, materials, or finishing.",
  },
  {
    title: "Transparency",
    desc: "Clear pricing, honest timelines, and open communication.",
  },
  {
    title: "Innovation",
    desc: "Modern design solutions driven by creativity and technology.",
  },
  {
    title: "Client-First",
    desc: "Every decision revolves around client comfort and satisfaction.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-primary py-24  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary-light text-center mb-12">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <div
              key={i}
              className="bg-primary-light p-6 rounded-2xl text-center"
            >
              <h4 className="text-lg font-semibold text-primary mb-2">
                {value.title}
              </h4>
              <p className="text-dark text-sm">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
