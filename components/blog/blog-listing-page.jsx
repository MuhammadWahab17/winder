"use client";

import FadeIn from "@/components/FadeIn";

const blogs = [
  {
    id: 1,
    title: "10 Luxury Interior Design Trends for 2025",
    category: "Luxury Trends",
    desc: "Discover the latest luxury interior design trends shaping modern homes this year...",
    image: "/img-1.png",
    author: "Ayesha Khan",
    date: "Jan 12, 2025",
  },
  {
    id: 2,
    title: "How to Renovate a 5 Marla House Like a Pro",
    category: "Renovation Guides",
    desc: "Smart renovation techniques that elevate your house without overspending...",
    image: "/img-2.png",
    author: "Ali Raza",
    date: "Jan 18, 2025",
  },
  {
    id: 3,
    title: "Best Material Choices for a Premium Interior",
    category: "Materials & Finishes",
    desc: "From marble tops to oak wood, here are the finest materials used by top designers...",
    image: "/img-1.png",
    author: "Sarah Ahmed",
    date: "Jan 22, 2025",
  },
];

export default function BlogList() {
  return (
    <section className="relative bg-gradient-to-b from-[#f3f0ea] to-[#e8e3d9] text-[#0f1624] px-3 sm:px-4 md:px-10 py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-72 h-72 bg-[#c49a41]/12 blur-3xl rounded-full -left-10 top-10" />
        <div className="absolute w-72 h-72 bg-[#0f1624]/10 blur-3xl rounded-full -right-10 bottom-10" />
      </div>

      <div className="max-w-7xl mx-auto relative px-3 sm:px-4 md:px-6">
        <FadeIn className="text-center mb-10 md:mb-14 px-2">
          <p className="text-xs uppercase tracking-[0.35em] text-[#6c6f7a] mb-3">
            Insights & Strategy
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0f1624]">
            Latest Blog Insights
          </h2>
          <p className="text-[#4a4f63] mt-3 max-w-2xl mx-auto text-sm sm:text-base">
            Fresh thinking on luxury interiors, materials, and renovation strategy.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {blogs.map((blog) => (
            <FadeIn
              key={blog.id}
              className="group bg-white border border-[#e0ddd6] rounded-3xl overflow-hidden shadow-[0_25px_70px_-40px_rgba(0,0,0,0.35)] hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 bg-[#0f1624] text-white font-semibold px-4 py-1 rounded-full text-xs shadow">
                  {blog.category}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between text-[#6c6f7a] text-[11px] sm:text-xs uppercase tracking-[0.2em]">
                  <span>By {blog.author}</span>
                  <span>{blog.date}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#0f1624] leading-snug">
                  {blog.title}
                </h3>

                <p className="text-[#4a4f63] leading-relaxed line-clamp-3 text-sm sm:text-base">
                  {blog.desc}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[#6c6f7a] text-xs sm:text-sm">5 min read</span>
                  <button className="flex items-center gap-2 text-[#0f1624] font-semibold hover:text-[#c49a41] transition">
                    Read More
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0f1624] text-white group-hover:bg-[#c49a41] group-hover:text-[#0f1624] transition">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
