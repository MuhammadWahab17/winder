
export default function BrandStory() {
  return (
    <section className="bg-primary py-24  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary-light  mb-6">
          Winder&Stilhaus Story
        </h2>

        <div className="space-y-5 text-white leading-relaxed">
          <p>
            We are a premium interior design and build studio dedicated to
            transforming residential and commercial spaces into timeless
            luxury environments. Our work blends elegant aesthetics with
            functional innovation.
          </p>

          <p>
            Our mission is to deliver personalized, high-quality design
            solutions while maintaining transparency, precision, and client
            satisfaction at every stage of the project.
          </p>

          <p>
            With over <b>10+ years of experience</b>, our team has successfully
            delivered hundreds of projects across villas, apartments, offices,
            and retail spaces.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-primary-light p-6 rounded-xl">
              <h4 className="text-primary font-semibold mb-2">Our Mission</h4>
              <p className="text-dark">
                To create meaningful luxury spaces that enhance lifestyle and
                long-term value for our clients.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-xl">
              <h4 className="text-primary font-semibold mb-2">Our Vision</h4>
              <p className="text-dark">
                To become the most trusted luxury interior design brand in the
                region through quality and innovation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
