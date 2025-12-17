// components/services/ServiceOverview.jsx
import { FaCheckCircle } from "react-icons/fa";

export default function ServiceOverview({ service }) {
  return (
    <section className="bg-primary py-20  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold text-primary-light mb-5">
            Service Overview
          </h2>
          {service.overview.map((text, i) => (
            <p key={i} className="text-white mb-4">
              {text}
            </p>
          ))}
        </div>

        <div className="bg-primary-light p-8 rounded-2xl">
          <h3 className="text-xl font-bold text-dark mb-4">
            Key Benefits
          </h3>
          <ul className="space-y-3">
            {service.benefits.map((item, i) => (
              <li key={i} className="flex gap-3 text-dark">
                <FaCheckCircle className="text-dark mt-1" />
                {item}
              </li>
            ))}
          </ul>

          <h4 className="text-lg font-bold text-dark mt-6 mb-2">
            Ideal For
          </h4>
          <ul className="text-dark space-y-2">
            {service.audience.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
