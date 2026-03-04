"use client";
import Image from "next/image";
import { ArrowRight, Shield, Users, Globe, Star } from "lucide-react";

const BADGES = [
  { icon: Globe, label: "20+ Destinations" },
  { icon: Users, label: "Small Groups" },
  { icon: Shield, label: "Door-to-Door" },
  { icon: Star, label: "Personally Hosted" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1800&q=85&fit=crop"
          alt="African savanna at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 lg:pt-40">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p className="text-earth-light text-xs tracking-[0.3em] uppercase mb-6 font-sans">
            Safari · Golf · Sights · Spa
          </p>

          {/* Headline */}
          <h1 className="font-serif text-ivory text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6">
            From Your Doorstep{" "}
            <span className="italic text-earth-light">to the Edge</span>{" "}
            of the Wild
          </h1>

          {/* Sub */}
          <p className="text-ivory/80 text-lg leading-relaxed mb-10 max-w-xl">
            Personally hosted, door-to-door journeys to South Africa and
            Zimbabwe where every detail is attended to and every moment is
            extraordinary.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#packages"
              className="group inline-flex items-center gap-3 bg-earth hover:bg-earth-light text-ivory px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 rounded-sm"
            >
              View Journeys
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#book"
              className="inline-flex items-center gap-2 border border-ivory/50 hover:border-ivory text-ivory px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 rounded-sm hover:bg-ivory/10"
            >
              Enquire Now
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6">
            {BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-ivory/70">
                <Icon size={14} className="text-earth-light" />
                <span className="text-xs tracking-wider">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-ivory/30 animate-pulse" />
      </div>
    </section>
  );
}
