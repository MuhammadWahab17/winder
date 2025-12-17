"use client";
import { useState } from "react";

const filters = ["All", "Living Rooms", "Bedrooms", "Kitchens", "Offices", "Villas"];

const projects = [
  {
    id: 1,
    title: "Modern Luxury Living",
    location: "DHA Lahore",
    type: "Living Rooms",
    image: "/assets/portfolio/kitchen.png",
  },
  {
    id: 2,
    title: "Minimal Bedroom Suite",
    location: "Gulberg",
    type: "Bedrooms",
    image: "/assets/portfolio/bedroom.png",
  },
  {
    id: 3,
    title: "Contemporary Kitchen",
    location: "Bahria Town",
    type: "Kitchens",
    image: "/img-1.png",
  },
  {
    id: 4,
    title: "Executive Office",
    location: "Blue Area",
    type: "Offices",
    image: "/assets/portfolio/bedroom.png",
  },
  {
    id: 5,
    title: "Luxury Villa Interior",
    location: "DHA Phase 6",
    type: "Villas",
    image: "/img-1.png",
  },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section className="bg-primary-light px-3 md:px-10 py-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Our Portfolio
        </h2>
        <p className="text-dark max-w-2xl mx-auto">
          Explore our curated collection of luxury interior projects crafted with precision and elegance.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap justify-center gap-4 mb-14">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full border text-sm transition
              ${
                activeFilter === filter
                  ? "bg-primary text-white border-accent"
                  : "border-primary text-primary hover:bg-accent hover:text-primary"
              }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid gap-8  md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-primary border border-accent rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-primary-light mb-2">
                {project.title}
              </h3>
              <p className="text-white/70 text-sm mb-1">
                📍 {project.location}
              </p>
              <p className="text-white/70 text-sm mb-5">
                Property Type: {project.type}
              </p>
              <a
                href={`/portfolio/${project.id}`}
                className="inline-block text-accent font-medium hover:underline"
              >
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
