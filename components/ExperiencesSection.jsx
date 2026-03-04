import Image from "next/image";
import { Eye, Compass, Coffee, Leaf } from "lucide-react";

const EXPERIENCES = [
  {
    icon: Eye,
    title: "Safari",
    tagline: "The Wild Kingdom",
    description:
      "The Big Five in their untouched kingdom, guided by those who know them best. Dawn game drives through Kruger and Hwange National Parks.",
    image:
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=600&q=80&fit=crop",
    alt: "Lion on safari",
  },
  {
    icon: Compass,
    title: "Golf",
    tagline: "Championship Courses",
    description:
      "Championship courses carved into the African landscape, where every hole is a vista. Play Leopard Creek, Gary Player Country Club, and more.",
    image:
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80&fit=crop",
    alt: "Golf course in Africa",
  },
  {
    icon: Leaf,
    title: "Sights & Culture",
    tagline: "Living History",
    description:
      "Ancient ruins, thundering falls, and the living history of two remarkable nations. Victoria Falls, Table Mountain, Cape Town's iconic landmarks.",
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0bba16d6a?w=600&q=80&fit=crop",
    alt: "Victoria Falls",
  },
  {
    icon: Coffee,
    title: "Spa & Wellness",
    tagline: "Nature's Restoration",
    description:
      "Restoration in the heart of nature, where stillness is the greatest indulgence. World-class bush spa experiences and vineyard wellness retreats.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80&fit=crop",
    alt: "Luxury spa experience",
  },
];

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="text-earth text-xs tracking-[0.3em] uppercase mb-4">
            What Awaits You
          </p>
          <h2 className="font-serif text-forest text-4xl lg:text-5xl leading-tight mb-6">
            Four Pillars of an{" "}
            <span className="italic">Extraordinary</span> Journey
          </h2>
          <p className="text-charcoal/70 text-lg leading-relaxed">
            Every Safari Greens journey weaves together all four dimensions of
            Africa — ensuring no two days, and no two moments, are alike.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {EXPERIENCES.map(({ icon: Icon, title, tagline, description, image, alt }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-sm bg-ivory-dark"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-earth/90 text-ivory px-3 py-1 text-xs tracking-widest uppercase">
                  {tagline}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-earth/10 rounded-sm p-2">
                    <Icon size={18} className="text-earth" />
                  </div>
                  <h3 className="font-serif text-forest text-2xl">{title}</h3>
                </div>
                <p className="text-charcoal/70 leading-relaxed text-sm">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
