const PHOTOS = [
  {
    src: "/images/gallery-migration.jpg",
    alt: "Buffalo river crossing at golden sunset",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "/images/gallery-lion-cub.jpg",
    alt: "Lion cub barely visible in the golden grass",
    span: "",
  },
  {
    src: "/images/exp-golf.jpg",
    alt: "Leopard Creek golf course, Malelane",
    span: "",
  },
  {
    src: "/images/exp-sights.jpg",
    alt: "Victoria Falls — The Smoke That Thunders",
    span: "",
  },
  {
    src: "/images/gallery-table-mountain.jpg",
    alt: "Table Mountain from Bloubergstrand, Cape Town",
    span: "",
  },
  {
    src: "/images/pkg-safari.jpg",
    alt: "Elephant herd at the waterhole, Hwange",
    span: "",
  },
  {
    src: "/images/gallery-stellenbosch.jpg",
    alt: "Stellenbosch vineyards, Cape Winelands",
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
              className={`relative overflow-hidden rounded-[20px] group ${span}`}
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
            className="inline-flex items-center gap-2 border border-ivory/40 hover:border-ivory text-ivory px-8 py-3 text-sm tracking-widest uppercase transition-colors rounded-[20px]"
          >
            Start Planning Your Journey
          </a>
        </div>
      </div>
    </section>
  );
}
