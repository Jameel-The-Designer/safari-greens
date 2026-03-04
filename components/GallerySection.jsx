const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80&fit=crop",
    alt: "Savanna at golden hour",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=500&q=80&fit=crop",
    alt: "Lion resting in the grass",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=500&q=80&fit=crop",
    alt: "Golf course with mountain backdrop",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1539650116574-75c0bba16d6a?w=500&q=80&fit=crop",
    alt: "Victoria Falls mist",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=500&q=80&fit=crop",
    alt: "Cape Town and Table Mountain",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1548235890-929ebb8b0a5c?w=500&q=80&fit=crop",
    alt: "Elephant at watering hole",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=80&fit=crop",
    alt: "Bush spa and wellness",
    span: "",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-forest">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-earth-light text-xs tracking-[0.3em] uppercase mb-4">
            The Experience
          </p>
          <h2 className="font-serif text-ivory text-4xl lg:text-5xl">
            A Glimpse Into Africa
          </h2>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 auto-rows-[200px] lg:auto-rows-[220px]">
          {PHOTOS.map(({ src, alt, span }, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-sm group ${span}`}
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/30 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#book"
            className="inline-flex items-center gap-2 border border-ivory/40 hover:border-ivory text-ivory px-8 py-3 text-sm tracking-widest uppercase transition-colors rounded-sm"
          >
            Start Planning Your Journey
          </a>
        </div>
      </div>
    </section>
  );
}
