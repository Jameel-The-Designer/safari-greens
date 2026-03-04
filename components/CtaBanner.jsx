import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1800&q=80&fit=crop&crop=center"
          alt="African sunset"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-forest/80" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-earth-light text-xs tracking-[0.3em] uppercase mb-6">
          Your Africa Awaits
        </p>
        <h2 className="font-serif text-ivory text-4xl lg:text-6xl leading-tight mb-8">
          The Journey of a Lifetime <span className="italic">Starts Here</span>
        </h2>
        <p className="text-ivory/70 text-lg mb-10 max-w-xl mx-auto">
          35 years of Africa. One trusted host. Your dream journey, handled
          with care from your doorstep to the edge of the wild.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#book"
            className="group inline-flex items-center gap-3 bg-earth hover:bg-earth-light text-ivory px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 rounded-sm"
          >
            Start Your Enquiry
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="tel:+15552345678"
            className="inline-flex items-center gap-2 border border-ivory/50 hover:border-ivory text-ivory px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 rounded-sm"
          >
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
