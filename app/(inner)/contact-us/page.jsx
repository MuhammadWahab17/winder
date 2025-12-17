"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // ✅ GA4 Tracking
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "contact_form_submit", {
        event_category: "Form",
        event_label: "Contact Page",
      });
    }

    // ✅ Push Lead to CRM
    await fetch("/api/crm-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    // ✅ Auto Email + WhatsApp Trigger API
    await fetch("/api/notify-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section className="bg-primary py-20  px-3 md:px-10 ">
      <div>
        <h2 className="text-4xl md:text-5xl text-center font-bold text-primary-light mb-6">
            Get in Touch
          </h2>
          <p className="text-white text-center mb-10">
            Tell us about your project and our design experts will contact you shortly.
          </p>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          
        {/* ✅ LEFT SIDE – CONTACT FORM */}
        <div>
          

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full p-4 rounded-xl bg-secondary text-white outline-none"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                className="w-full p-4 rounded-xl bg-secondary text-white outline-none"
              />
              <input
                name="phone"
                placeholder="Phone"
                required
                className="w-full p-4 rounded-xl bg-secondary text-white outline-none"
              />
              <input
                name="city"
                placeholder="City"
                className="w-full p-4 rounded-xl bg-secondary text-white outline-none"
              />

              <select
                name="service"
                required
                className="w-full p-4 rounded-xl bg-secondary text-white outline-none"
              >
                <option value="">Select Service</option>
                <option>Luxury Interior Design</option>
                <option>Design & Build Renovation</option>
                <option>Turnkey Execution</option>
                <option>Residential Remodeling</option>
                <option>Space & Lighting Planning</option>
                <option>Custom Furniture</option>
              </select>

              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your project"
                className="w-full p-4 rounded-xl bg-secondary text-white outline-none"
              />

              <button
                disabled={loading}
                className="w-full bg-primary-light text-primary py-4 rounded-xl font-semibold hover:scale-105 transition"
              >
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          ) : (
            <div className="bg-secondary p-10 rounded-3xl text-center">
              <h3 className="text-3xl font-bold text-primary-light mb-3">
                Thank You!
              </h3>
              <p className="text-white">
                Your request has been sent successfully. Our team will contact you shortly.
              </p>
            </div>
          )}
        </div>

        {/* ✅ RIGHT SIDE – CONTACT INFO + MAP */}
        <div>
          <div className="bg-secondary rounded-3xl p-8 mb-10">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Contact Information
            </h3>
            <p className="text-white mb-2">📞 +92 300 1234567</p>
            <p className="text-white mb-2">✉️ info@luxuryinteriors.com</p>
            <p className="text-white mb-2">
              📍 DHA Phase 6, Lahore, Pakistan
            </p>
            <p className="text-white mt-4">
              🕒 Mon – Sat: 10:00 AM – 7:00 PM
            </p>
          </div>

          {/* ✅ Google Map */}
          <div className="rounded-3xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=DHA%20Phase%206%20Lahore&output=embed"
              width="100%"
              height="350"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}



/*
1️⃣ /api/crm-lead

Push data to:

HubSpot

Zoho

Salesforce

Or your own CRM

2️⃣ /api/notify-user

Triggers:

Auto confirmation email

WhatsApp message via Twilio / WhatsApp Cloud API
*/