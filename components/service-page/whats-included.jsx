import { FaCheck } from "react-icons/fa";

export default function WhatsIncluded({ service }) {
  return (
    <section className="bg-primary py-20  px-3 md:px-10 ">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl text-center font-bold text-primary-light mb-8">
          What's Included
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {service.includes.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-primary-light p-5 rounded-xl"
            >
              <FaCheck className="text-dark" />
              <p className="text-dark font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
