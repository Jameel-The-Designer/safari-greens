const ITEMS = [
  "Business Class Flights",
  "Private Limo Transfer",
  "5-Star Accommodation",
  "World-Class Safari",
  "Signature Golf",
  "Fully Hosted Experience",
  "Victoria Falls",
  "Leopard Creek",
  "Cape Winelands",
  "Big Five Encounters",
];

export default function MarqueeBanner() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-earth overflow-hidden py-4">
      <div className="flex animate-marquee whitespace-nowrap gap-0">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 text-ivory text-xs tracking-[0.2em] uppercase px-8"
          >
            {item}
            <span className="text-ivory/40 text-base">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
