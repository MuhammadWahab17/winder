// components/about/FounderSection.jsx

export default function FounderSection() {
  return (
    <section className="bg-primary-light py-24  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <img
          src="/assets/profile/img-1.png"
          alt="Founder"
          className="rounded-3xl object-cover w-96 h-auto"
        />

        <div>
          <h2 className="text-3xl font-bold text-primary mb-4">
            Founder & Creative Director
          </h2>

          <h3 className="text-xl font-semibold text-white mb-2">
            Kiran Ahmed
          </h3>

          <p className="text-dark leading-relaxed">
            With over a decade of experience in luxury interior design, Ahmed
            leads every project with a passion for precision, innovation, and
            craftsmanship. His vision drives the studio’s commitment to
            excellence and client satisfaction.
          </p>
        </div>
      </div>
    </section>
  );
}
