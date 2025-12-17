// components/services/ServiceProcess.jsx
import {
  FaRegClock,
  FaDraftingCompass,
  FaHammer,
  FaClipboardCheck,
} from "react-icons/fa";

export default function ServiceProcess({service}) {
  const steps = [
    {
      title: "Consultation",
      icon: <FaRegClock />,
      desc: "Understanding requirements, goals and budget.",
    },
    {
      title: "Design & Planning",
      icon: <FaDraftingCompass />,
      desc: "Layouts, 3D visuals and material selection.",
    },
    {
      title: "Execution",
      icon: <FaHammer />,
      desc: "Site work, supervision and quality control.",
    },
    {
      title: "Final Handover",
      icon: <FaClipboardCheck />,
      desc: "Final inspection and smooth handover.",
    },
  ];

  return (
    <section className="bg-primary-light py-20  px-3 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-primary text-center mb-10">
          Process of {service.title}  Service
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-primary p-6 rounded-2xl text-center"
            >
              <div className="w-14 h-14 mx-auto flex items-center justify-center text-primary-light text-xl mb-4 bg-primary/40 rounded-full">
                {step.icon}
              </div>
              <h4 className="text-lg font-semibold text-primary-light mb-2">
                {step.title}
              </h4>
              <p className="text-white text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
