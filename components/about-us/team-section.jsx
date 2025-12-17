// components/about/TeamSection.jsx

const team = [
  {
    name: "Sarah Malik",
    role: "Senior Interior Designer",
    expertise: "Luxury Residential Spaces",
    img: "/assets/profile/img-1.png",
  },
  {
    name: "Omar Hassan",
    role: "Project Manager",
    expertise: "Turnkey Execution",
    img: "/assets/profile/img-1.png",
  },
  {
    name: "Ayesha Noor",
    role: "Architect",
    expertise: "Space Planning",
    img: "/assets/profile/img-1.png",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-primary py-24  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary-light text-center mb-12">
          Meet Our Team
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div
              key={i}
              className="bg-primary-light rounded-3xl overflow-hidden"
            >
              <img
                src={member.img}
                alt={member.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h4 className="text-primary font-semibold text-lg">
                  {member.name}
                </h4>

                <p className="text-dark">{member.role}</p>

                <p className="text-dark text-sm mt-1">
                  Expertise: {member.expertise}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
