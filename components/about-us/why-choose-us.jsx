// components/about/WhyChooseUs.jsx

const stats = [
  { label: "Years Experience", value: "10+" },
  { label: "Projects Completed", value: "500+" },
  { label: "Happy Clients", value: "480+" },
  { label: "Trusted Vendors", value: "50+" },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-primary-light py-24  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary text-center mb-12">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-primary p-6 rounded-2xl text-center"
            >
              <h3 className="text-3xl font-bold text-primary-light">
                {stat.value}
              </h3>
              <p className="text-white mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        <ul className="grid md:grid-cols-2 gap-6 text-white font-semibold">
          <li className="bg-primary p-5 rounded-xl">Award-Winning Design Team</li>
          <li className="bg-primary p-5 rounded-xl">Certified Industry Specialists</li>
          <li className="bg-primary p-5 rounded-xl">Premium Material Sourcing</li>
          <li className="bg-primary p-5 rounded-xl">Dedicated Project Managers</li>
        </ul>
      </div>
    </section>
  );
}
