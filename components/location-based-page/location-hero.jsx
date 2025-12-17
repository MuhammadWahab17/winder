"use client";
import { useState } from "react";

export default function LocationHero({ location }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-primary py-28 px-3 md:px-10 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-light mb-4">
            Luxury Interior Design in {location}
          </h1>

          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Premium interior design and renovation services tailored specifically
            for homes and commercial spaces in {location}.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="inline-block bg-primary-light text-dark px-10 py-4 rounded-full font-semibold hover:opacity-90 transition"
          >
            Get a Free Quote →
          </button>
        </div>
      </section>

      {/* QUOTE MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary px-4">
          <div className="w-full max-w-lg rounded-3xl bg-primary p-8 relative">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-white text-xl hover:opacity-70"
            >
              ✕
            </button>

            <h3 className="text-2xl md:text-3xl font-bold text-primary-light mb-6 text-center">
              Get a Free Quote
            </h3>

            <form className="grid gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />
              <input
                type="text"
                placeholder="Property Location"
                defaultValue={location}
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />
              <textarea
                rows={3}
                placeholder="Tell us about your project…"
                className="bg-accent text-dark p-3 rounded-xl outline-none"
              />

              <button
                type="submit"
                className="bg-primary-light text-dark py-3 rounded-full font-semibold mt-4 hover:opacity-90 transition"
              >
                Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
