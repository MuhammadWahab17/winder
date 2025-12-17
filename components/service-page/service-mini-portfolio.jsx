// components/services/ServiceMiniPortfolio.jsx

export default function ServiceMiniPortfolio({service}) {
  const projects = [
    {
      title: "Modern Living Room",
      location: "Dubai Marina",
      image: "/assets/portfolio/kitchen.png",
    },
    {
      title: "Luxury Bedroom",
      location: "Palm Jumeirah",
      image: "/assets/portfolio/bedroom.png",
    },
    {
      title: "Premium Kitchen",
      location: "Business Bay",
      image: "/img-2.png",
    },
    {
      title: "Executive Office",
      location: "Downtown Dubai",
      image: "/img-1.png",
    },
  ];

  return (
    <section className="bg-primary-light py-20 px-3 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-primary text-center mb-10">
         {service.title} Related Projects
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {projects.map((item, i) => (
            <div
              key={i}
              className="bg-primary rounded-2xl overflow-hidden group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition"
              />
              <div className="p-4">
                <h4 className="text-white font-semibold">
                  {item.title}
                </h4>
                <p className="text-focus text-sm mb-3">
                  {item.location}
                </p>

                <a
                  href="/portfolio"
                  className="inline-block text-sm text-white underline underline-offset-4"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
