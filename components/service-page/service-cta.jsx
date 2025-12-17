// components/services/ServiceCTA.jsx

export default function ServiceCTA() {
  return (
    <section className="bg-primary-light py-20 px-3 md:px-10">
      <div className="max-w-5xl mx-auto text-center rounded-3xl bg-primary p-12 border border-accent/20">
        <h3 className="text-3xl font-bold text-primary-light mb-4">
          Let’s Design Your Dream Space
        </h3>

        <p className="text-white mb-8 max-w-2xl mx-auto">
          Book a free consultation with our design experts and start your
          luxury interior transformation today.
        </p>

        <a
          href="/contact-us"
          className="inline-block bg-primary-light text-dark px-10 py-4 rounded-full font-semibold hover:opacity-90 transition"
        >
          Book Free Design Call →
        </a>
      </div>
    </section>
  );
}
