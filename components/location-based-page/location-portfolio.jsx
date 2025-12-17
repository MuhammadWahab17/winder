// components/location/LocationPortfolio.jsx

export default function LocationPortfolio({ location }) {
  const projects = [
    { title: "Luxury Villa Interior", img: "/assets/portfolio/kitchen.png" },
    { title: "Modern Apartment", img: "/assets/portfolio/bedroom.png" },
    { title: "Corporate Office", img: "/assets/portfolio/kitchen.png" },
  ];

  return (
    <section className="bg-primary-light py-20  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-dark mb-10">
          Recent Projects in {location}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-primary">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="text-primary-light font-semibold">{p.title}</h4>
                <p className="text-focus text-sm">{location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
