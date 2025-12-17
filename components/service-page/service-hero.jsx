// components/services/ServiceHero.jsx
export default function ServiceHero({ service }) {
  return (
    <section className="relative  h-auto px-3 md:px-10 py-20 flex items-center bg-primary">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${service.heroImage})` }}
      />
      <div className=" py-20 mx-auto  text-center  relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-light mb-6 ">
          {service.title}
        </h1>
        <p className="text-white mb-28">{service.tagline}</p>
        <a
          href="/contact-us"
          className="bg-primary  text-white px-7 py-3 rounded-full font-semibold"
        >
          Get Free Consultation →
        </a>
      </div>
    </section>
  );
}
