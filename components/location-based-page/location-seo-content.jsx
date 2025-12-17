// components/location/LocationSEOContent.jsx

export default function LocationSEOContent({ location }) {
  return (
    <section className="bg-primary-light   grid grid-cols-1 lg:grid-cols-5 gap-16 px-3 md:px-10 py-20 ">
      

      <div className="col-span-3  grid grid-cols-2 md:grid-cols-4 gap-3">
          <img
            src="/assets/portfolio/bedroom.png"
            className="rounded-3xl object-cover h-[160px] w-full"
            alt=""
          />

          <img
            src="/assets/portfolio/bedroom.png"
            className="rounded-3xl object-cover h-[160px] w-full"
            alt=""
          />

          <img
            src="/assets/portfolio/bedroom.png"
            className="rounded-3xl object-cover h-[160px] w-full col-span-2"
            alt=""
          />

          <img
            src="/img-1.png"
            className="rounded-3xl object-cover h-[160px] w-full col-span-2"
            alt=""
          />

          <img
            src="/img-2.png"
            className="rounded-3xl object-cover h-[160px] w-full"
            alt=""
          />

          <img
            src="/img-2.png"
            className="rounded-3xl object-cover h-[160px] w-full"
            alt=""
          />
        </div>


        <div className="max-w-5xl col-span-2 mx-auto text-white leading-relaxed space-y-5">
        <h2 className="text-3xl font-bold text-primary mb-4">
          Interior Design Services in {location}
        </h2>

        <p className="text-dark">
          We provide premium interior design and renovation services across
          {` ${location}`}, delivering bespoke luxury solutions for residential
          and commercial properties. Our work spans apartments, villas,
          penthouses, offices, and retail spaces.
        </p>

        

        <p className="text-dark">
          Whether you're renovating a modern apartment or transforming a full
          villa, our team ensures seamless execution with superior finishing
          and on-time delivery.
        </p>
      </div>
    </section>
  );
}
