"use client";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

const JOURNEY_OPTIONS = [
  "The Signature Journey (South Africa & Zimbabwe, 10–14 days)",
  "The Safari Immersion (South Africa & Zimbabwe, 7–10 days)",
  "The Golf Pilgrimage (South Africa, 8–12 days)",
  "Private Group / Corporate",
  "Custom / Not Sure Yet",
];

export default function BookingSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dates: "",
    groupSize: "",
    journey: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="book" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Left — copy */}
          <div className="lg:col-span-2">
            <p className="text-earth text-xs tracking-[0.3em] uppercase mb-6">
              Begin Your Journey
            </p>
            <h2 className="font-serif text-forest text-4xl lg:text-5xl leading-tight mb-6">
              Let&apos;s Plan Your Africa
            </h2>
            <p className="text-charcoal/70 leading-relaxed mb-8">
              Fill in the form and we&apos;ll get back to you within 24 hours
              with a personalised itinerary proposal — no obligation, no
              pressure.
            </p>

            {/* Trust items */}
            <ul className="space-y-4 text-sm text-charcoal/70">
              {[
                "Personal response within 24 hours",
                "No booking fees or obligations",
                "Fully bespoke itinerary proposal",
                "Direct line to your host",
                "35+ years of Africa expertise",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-earth/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={12} className="text-earth" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 pt-8 border-t border-ivory-dark">
              <p className="text-xs text-charcoal/50 mb-3 uppercase tracking-widest">
                Or contact directly
              </p>
              <a
                href="mailto:info@safarigreens.com"
                className="block text-forest hover:text-earth transition-colors font-medium mb-1"
              >
                info@safarigreens.com
              </a>
              <a
                href="tel:+15552345678"
                className="block text-forest hover:text-earth transition-colors font-medium"
              >
                +1 (555) 234-5678
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-forest text-ivory p-12 rounded-[20px] text-center">
                <CheckCircle size={48} className="text-earth-light mx-auto mb-6" />
                <h3 className="font-serif text-3xl mb-4">Thank You</h3>
                <p className="text-ivory/70 leading-relaxed">
                  We&apos;ve received your enquiry and will be in touch within
                  24 hours with a personalised proposal for your Africa journey.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="bg-ivory-dark rounded-[20px] p-8 lg:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handle}
                      placeholder="John & Jane Smith"
                      className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handle}
                      placeholder="john@example.com"
                      className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handle}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                      Preferred Travel Dates
                    </label>
                    <input
                      type="text"
                      name="dates"
                      value={form.dates}
                      onChange={handle}
                      placeholder="e.g. Oct / Nov 2026"
                      className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                      Group Size
                    </label>
                    <select
                      name="groupSize"
                      value={form.groupSize}
                      onChange={handle}
                      className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors"
                    >
                      <option value="">Select size</option>
                      {["2 (Couple)", "3–4", "5–8", "9–12", "13–16"].map(
                        (s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                      Journey of Interest
                    </label>
                    <select
                      name="journey"
                      value={form.journey}
                      onChange={handle}
                      className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors"
                    >
                      <option value="">Select journey</option>
                      {JOURNEY_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-charcoal/60 mb-2">
                    Tell Us About Your Dream Trip
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    rows={4}
                    placeholder="What matters most to you — safari, golf, both? Any special occasions or requirements?"
                    className="w-full bg-ivory border border-ivory-dark rounded-[20px] px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-earth transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-forest hover:bg-earth text-ivory py-4 text-sm tracking-widest uppercase font-medium transition-colors duration-300 rounded-[20px] disabled:opacity-60"
                >
                  {loading ? (
                    <span className="animate-pulse">Sending…</span>
                  ) : (
                    <>
                      Send My Enquiry
                      <Send size={14} />
                    </>
                  )}
                </button>
                <p className="text-xs text-charcoal/40 text-center">
                  We respond within 24 hours. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
