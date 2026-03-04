import Image from "next/image";
import { ArrowRight } from "lucide-react";

const STATS = [
  { number: "35+", label: "Years of Experience" },
  { number: "100%", label: "Personally Hosted" },
  { number: "2", label: "Countries, One Heart" },
  { number: "500+", label: "Travellers Hosted" },
];

export default function FounderSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=700&q=80&fit=crop"
                alt="African landscape at sunset"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-forest text-ivory p-6 w-56">
              <p className="font-serif text-3xl mb-1">35+</p>
              <p className="text-ivory/60 text-xs tracking-wider uppercase">
                Years personally hosting journeys to Africa
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-earth text-xs tracking-[0.3em] uppercase mb-6">
              The Founder
            </p>
            <h2 className="font-serif text-forest text-4xl lg:text-5xl leading-tight mb-6">
              Born in Zimbabwe. <span className="italic">Bridging Worlds.</span>
            </h2>
            <blockquote className="border-l-2 border-earth pl-6 mb-8 text-charcoal/70 italic text-lg leading-relaxed font-serif">
              &ldquo;I was born in Zimbabwe. I have lived in Massachusetts for 35
              years. This company exists because I wanted to build a bridge
              between the two.&rdquo;
            </blockquote>
            <p className="text-charcoal/70 leading-relaxed mb-8">
              Safari Greens was founded on a simple belief: that the way you
              travel matters as much as where you go. Every journey is hosted
              personally — from the car at your door to the final farewell at
              the airport. No third-party agents. No group tours. Just you, the
              land, and someone who has spent a lifetime learning both.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {STATS.map(({ number, label }) => (
                <div key={label}>
                  <p className="font-serif text-forest text-3xl font-medium">
                    {number}
                  </p>
                  <p className="text-charcoal/60 text-xs tracking-wider uppercase mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#book"
              className="group inline-flex items-center gap-2 text-earth text-sm tracking-widest uppercase font-medium border-b border-earth pb-0.5 hover:text-earth-light hover:border-earth-light transition-colors"
            >
              Start Your Journey
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
