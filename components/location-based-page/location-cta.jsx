"use client";
import { useState } from "react";

export default function LocationCTA({ location }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* CTA SECTION */}
      <section className="bg-primary py-24 px-3 md:px-10 text-center">
        <h3 className="text-3xl font-bold text-primary-light mb-6">
          Schedule Free Site Visit in {location}
        </h3>

        <p className="text-white/80 mb-8  max-w-xl mx-auto">
          Book a free design consultation and site inspection with our specialist
          team today.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="inline-block bg-primary-light text-dark px-10 py-4 rounded-full font-semibold hover:opacity-90 transition"
        >
          Schedule Now →
        </button>
      </section>

      {/* SCHEDULE MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary px-4">
          <div className="w-full max-w-lg rounded-3xl bg-primary p-8 relative">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-white text-xl hover:opacity-70"
            >
              ✕
            </button>

            <h3 className="text-2xl md:text-3xl font-bold text-primary-light mb-6 text-center">
              Schedule Free Site Visit
            </h3>

            <form className="grid gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />

              <input
                type="tel"
                placeholder="Phone"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />

              <input
                type="email"
                placeholder="Email"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />

              <input
                type="text"
                defaultValue={location}
                placeholder="City / Location"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />

              <input
                type="date"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />

              <button
                type="submit"
                className="bg-primary-light text-dark py-3 rounded-full font-semibold mt-4 hover:opacity-90 transition"
              >
                Confirm Site Visit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
