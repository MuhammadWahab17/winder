"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PostcodeGatePage() {
  const router = useRouter();
  const [postcode, setPostcode] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);

  // ✅ Example serviceable postcodes (replace with DB/API later)
  const serviceablePostcodes = ["54000", "54792", "54810", "44000"];

  const checkAvailability = async () => {
    if (!postcode) return;
    setLoading(true);

    const isAvailable = serviceablePostcodes.includes(postcode);

    setTimeout(() => {
      if (isAvailable) {
        setStatus("available");

        // ✅ Auto redirect to location page
        router.push(`/locations/${postcode}`);
      } else {
        setStatus("unavailable");
      }

      setLoading(false);
    }, 800);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    await fetch("/api/postcode-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postcode, ...data }),
    });

    setLeadSaved(true);
  };

  return (
    <section className="bg-primary min-h-screen flex items-center justify-center px-6">
      <div className="bg-primary-light w-full max-w-3xl rounded-3xl p-10 shadow-xl text-center">

        {/* ✅ Heading */}
        <h1 className="text-4xl font-bold text-primary mb-4">
          Check Service Availability
        </h1>
        <p className="text-dark mb-8">
          Enter your postcode to see if our luxury interior services are available in your area.
        </p>

        {/* ✅ Input Section */}
        {status === null && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              placeholder="Enter Zip / Postcode"
              className="px-5 py-4 rounded-xl bg-white text-dark outline-none w-full sm:w-[260px]"
            />
            <button
              onClick={checkAvailability}
              disabled={loading}
              className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              {loading ? "Checking..." : "Check Availability"}
            </button>
          </div>
        )}

        {/* ✅ AVAILABLE RESULT */}
        {status === "available" && (
          <div className="mt-10">
            <h3 className="text-2xl font-bold text-highlight mb-3">
              ✅ Service Available in Your Area!
            </h3>
            <p className="text-white">
              Redirecting you to your local service page...
            </p>
          </div>
        )}

        {/* ✅ NOT AVAILABLE RESULT */}
        {status === "unavailable" && !leadSaved && (
          <div className="mt-10">
            <h3 className="text-2xl font-bold text-error mb-3">
              ❌ Service Not Available Yet
            </h3>
            <p className="text-dark mb-8">
              Leave your details and we’ll notify you when we launch in your area.
            </p>

            {/* ✅ Lead Capture Form */}
            <form onSubmit={handleLeadSubmit} className="space-y-5 max-w-md mx-auto">
              <input
                name="name"
                required
                placeholder="Full Name"
                className="w-full p-4 rounded-xl bg-white text-dark outline-none"
              />
              <input
                name="phone"
                required
                placeholder="Phone"
                className="w-full p-4 rounded-xl bg-white text-dark outline-none"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className="w-full p-4 rounded-xl bg-white text-dark outline-none"
              />
              <input
                name="city"
                placeholder="City"
                className="w-full p-4 rounded-xl bg-white text-dark outline-none"
              />

              <button className="w-full bg-primary text-white py-4 rounded-xl font-semibold hover:scale-105 transition">
                Notify Me
              </button>
            </form>
          </div>
        )}

        {/* ✅ Confirmation */}
        {leadSaved && (
          <div className="mt-10">
            <h3 className="text-3xl font-bold text-accent mb-3">
              Thank You!
            </h3>
            <p className="text-white">
              Your request has been saved. We’ll contact you as soon as we expand to your area.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
