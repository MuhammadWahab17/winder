"use client";

const projectData = {
  title: "Modern Luxury Living",
  location: "DHA Lahore",
  type: "Living Room",
  images: ["/assets/portfolio/kitchen.png", "/assets/portfolio/bedroom.png", "/assets/portfolio/kitchen.png"],
  brief:
    "The client wanted a modern yet warm luxury living room that reflects elegance and comfort.",
  challenge:
    "Limited natural lighting and compact space layout required strategic planning.",
  solution:
    "We introduced layered lighting, reflective textures, and custom seating to enhance openness.",
  materials: [
    "Italian marble flooring",
    "Custom wooden wall panels",
    "Soft velvet upholstery",
    "Warm ambient LED lighting",
  ],
  outcome:
    "A visually spacious, premium living area that perfectly balances aesthetics and comfort.",
  beforeAfter: {
    before: "/img-1.png",
    after: "/img-2.png",
  },
};

export default function ProjectDetailPage() {
  return (
    <section className="bg-primary py-20 px-3 md:px-10">
      {/* Title */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-light mb-3">
          {projectData.title}
        </h1>
        <p className="text-white">
          {projectData.location} • {projectData.type}
        </p>
      </div>

      {/* Image Gallery */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {projectData.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            className="rounded-2xl object-cover h-64 w-full"
            alt="Project image"
          />
        ))}
      </div>

      {/* Project Info */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h3 className="text-2xl font-semibold text-primary-light mb-3">
            Client Brief
          </h3>
          <p className="text-white mb-6">{projectData.brief}</p>

          <h3 className="text-2xl font-semibold text-primary-light mb-3">
            Challenge
          </h3>
          <p className="text-white mb-6">{projectData.challenge}</p>

          <h3 className="text-2xl font-semibold text-primary-light mb-3">
            Our Solution
          </h3>
          <p className="text-white">{projectData.solution}</p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-primary-light mb-4">
            Materials Used
          </h3>
          <ul className="space-y-2 mb-8">
            {projectData.materials.map((item, i) => (
              <li key={i} className="text-white">
                • {item}
              </li>
            ))}
          </ul>

          <h3 className="text-2xl font-semibold text-primary-light mb-3">
            Final Outcome
          </h3>
          <p className="text-white">{projectData.outcome}</p>
        </div>
      </div>

      {/* Before & After */}
      <div className="grid bg-primary md:grid-cols-2 gap-8 mb-20">
        <div>
          <h3 className="text-xl font-semibold text-accent mb-3">
            Before
          </h3>
          <img
            src={projectData.beforeAfter.before}
            className="rounded-2xl h-84 w-full "
            alt="Before"
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-accent mb-3">
            After
          </h3>
          <img
            src={projectData.beforeAfter.after}
            className="rounded-2xl h-84 w-full"
            alt="After"
          />
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary-light rounded-3xl p-10 text-center">
        <h3 className="text-3xl font-bold text-primary mb-4">
          Inspired by This Project?
        </h3>
        <p className="text-primary mb-8">
          Let us design and build a luxury space tailored to your lifestyle.
        </p>
        <a href="/#ai-calculator" className="bg-primary inline-block text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
          Start Similar Project →
        </a>
      </div>
    </section>
  );
}
