import { ArrowRight, Check, Star } from "lucide-react";

const PACKAGES = [
  {
    name: "The Signature Journey",
    badge: "Most Popular",
    badgeColor: "bg-earth text-ivory",
    region: "South Africa & Zimbabwe",
    duration: "10 to 14 Days",
    price: "From $18,500",
    priceNote: "per person",
    description:
      "Our flagship experience. Safari through Kruger, golf at Leopard Creek, marvel at Victoria Falls, and wine down in the Cape. Meticulously woven into one seamless journey.",
    includes: [
      "Business class flights",
      "Private limo transfers",
      "5-star lodges & hotels",
      "Big Five game drives",
      "Leopard Creek golf round",
      "Gary Player CC round",
      "Victoria Falls excursion",
      "Cape Winelands tour",
      "All meals & beverages",
      "Personal hosting throughout",
    ],
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80&fit=crop",
    featured: true,
  },
  {
    name: "The Safari Immersion",
    badge: "Best Value",
    badgeColor: "bg-forest text-ivory",
    region: "South Africa & Zimbabwe",
    duration: "7 to 10 Days",
    price: "From $12,500",
    priceNote: "per person",
    description:
      "Deep into the wild. Multiple reserves, expert trackers, luxury bush camps, and the thundering beauty of Victoria Falls — all personally hosted.",
    includes: [
      "Business class flights",
      "Private transfers",
      "Luxury bush camps",
      "Kruger National Park",
      "Hwange National Park",
      "Victoria Falls visit",
      "Night game drives",
      "Bush walks",
      "All-inclusive dining",
      "Personal hosting",
    ],
    image: "https://images.unsplash.com/photo-1548235890-929ebb8b0a5c?w=800&q=80&fit=crop",
    featured: false,
  },
  {
    name: "The Golf Pilgrimage",
    badge: "For Golfers",
    badgeColor: "bg-charcoal text-ivory",
    region: "South Africa",
    duration: "8 to 12 Days",
    price: "From $15,000",
    priceNote: "per person",
    description:
      "Africa's finest fairways. Leopard Creek's Crocodile River views, Sun City's Gary Player CC, and hidden gems — paired with safari mornings and Cape evenings.",
    includes: [
      "Business class flights",
      "Private transfers",
      "5-star accommodation",
      "5–7 championship rounds",
      "Leopard Creek (guaranteed)",
      "Gary Player Country Club",
      "Morning safari drives",
      "Cape Town extension",
      "Equipment handling",
      "Personal hosting",
    ],
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80&fit=crop",
    featured: false,
  },
];

export default function PackagesSection() {
  return (
    <section id="packages" className="py-24 lg:py-32 bg-forest">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-earth-light text-xs tracking-[0.3em] uppercase mb-4">
            Our Collections
          </p>
          <h2 className="font-serif text-ivory text-4xl lg:text-5xl leading-tight mb-6">
            Three Journeys. One Africa.
          </h2>
          <p className="text-ivory/60 text-lg max-w-xl mx-auto leading-relaxed">
            Each journey is fully bespoke within its framework — your dates,
            your pace, your priorities. We handle everything else.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col bg-ivory rounded-sm overflow-hidden transition-transform hover:-translate-y-1 duration-300 ${
                pkg.featured ? "ring-2 ring-earth" : ""
              }`}
            >
              {/* Featured badge */}
              {pkg.featured && (
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-earth text-ivory text-xs px-3 py-1 tracking-wider">
                  <Star size={10} fill="currentColor" />
                  Most Popular
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/60 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span
                    className={`text-xs tracking-widest uppercase px-2 py-1 ${pkg.badgeColor}`}
                  >
                    {pkg.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6 lg:p-7">
                <div className="mb-4">
                  <h3 className="font-serif text-forest text-2xl mb-1">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-charcoal/60 uppercase tracking-wider">
                    <span>{pkg.region}</span>
                    <span>·</span>
                    <span>{pkg.duration}</span>
                  </div>
                </div>

                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  {pkg.description}
                </p>

                {/* Includes */}
                <ul className="space-y-2 mb-6">
                  {pkg.includes.slice(0, 6).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check size={14} className="text-earth mt-0.5 flex-shrink-0" />
                      <span className="text-charcoal/80">{item}</span>
                    </li>
                  ))}
                  {pkg.includes.length > 6 && (
                    <li className="text-xs text-charcoal/50 pl-5">
                      + {pkg.includes.length - 6} more inclusions
                    </li>
                  )}
                </ul>

                {/* Price & CTA */}
                <div className="mt-auto pt-6 border-t border-ivory-dark">
                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <p className="font-serif text-forest text-2xl font-medium">
                        {pkg.price}
                      </p>
                      <p className="text-xs text-charcoal/50">{pkg.priceNote}</p>
                    </div>
                  </div>
                  <a
                    href="#book"
                    className="group w-full flex items-center justify-center gap-2 bg-forest hover:bg-earth text-ivory py-3 text-sm tracking-widest uppercase font-medium transition-colors duration-300 rounded-sm"
                  >
                    Enquire About This Journey
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-ivory/40 text-sm mt-12">
          All journeys include business class flights, private transfers, and
          full personal hosting. Prices vary by season and group size.
        </p>
      </div>
    </section>
  );
}
