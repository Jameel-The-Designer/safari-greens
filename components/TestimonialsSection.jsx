"use client";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "We have traveled widely, but nothing comes close to being personally guided by someone who genuinely calls this place home.",
    author: "Jonathan & Claire M.",
    trip: "The Signature Journey, 2024",
    rating: 5,
  },
  {
    quote:
      "The golf alone would have justified the trip. But the sunsets over the Kruger, the elephants at dawn — it was the most complete experience of my life.",
    author: "David R.",
    trip: "The Golf Pilgrimage, 2024",
    rating: 5,
  },
  {
    quote:
      "From the private car at our front door to standing at the edge of Victoria Falls, every single detail was handled. We just had to show up.",
    author: "Sarah & Mark T.",
    trip: "The Safari Immersion, 2023",
    rating: 5,
  },
  {
    quote:
      "The level of access we had — the lodges, the rangers, the courses — simply isn't possible to arrange on your own. Safari Greens is something truly different.",
    author: "Robert & Helen F.",
    trip: "The Signature Journey, 2023",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section className="py-24 lg:py-32 bg-ivory-dark">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <p className="text-earth text-xs tracking-[0.3em] uppercase mb-12">
          Traveller Stories
        </p>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-8">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} size={18} className="text-earth fill-earth" />
          ))}
        </div>

        {/* Quote */}
        <blockquote
          key={current}
          className="font-serif text-forest text-2xl lg:text-3xl leading-relaxed mb-8 italic"
        >
          &ldquo;{t.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="mb-10">
          <p className="font-medium text-forest">{t.author}</p>
          <p className="text-charcoal/50 text-sm">{t.trip}</p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-forest/20 flex items-center justify-center hover:bg-forest hover:text-ivory transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-earth w-6" : "bg-forest/20"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-forest/20 flex items-center justify-center hover:bg-forest hover:text-ivory transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
