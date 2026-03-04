import { Users, Gift, Shield, Globe } from "lucide-react";

const PERKS = [
  {
    icon: Users,
    title: "Groups of 4–16",
    description:
      "Small enough for intimacy, large enough to share the wonder. Every group feels like a private expedition.",
  },
  {
    icon: Gift,
    title: "Group Leader Advantage",
    description:
      "Organise a group of 12 or more and your own journey is complimentary. A genuine thank-you for bringing friends to Africa.",
  },
  {
    icon: Shield,
    title: "VIP Concierge",
    description:
      "Pre-trip briefing calls, a dedicated WhatsApp group, and 24/7 on-the-ground support throughout your journey.",
  },
  {
    icon: Globe,
    title: "Corporate & Incentive",
    description:
      "An Africa journey is the ultimate corporate incentive. We design bespoke programmes for leadership retreats and team rewards.",
  },
];

export default function GroupsSection() {
  return (
    <section id="groups" className="py-24 lg:py-32 bg-ivory-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="text-earth text-xs tracking-[0.3em] uppercase mb-6">
              Private Groups & Corporate
            </p>
            <h2 className="font-serif text-forest text-4xl lg:text-5xl leading-tight mb-6">
              Bring Your People{" "}
              <span className="italic">to the Wild</span>
            </h2>
            <p className="text-charcoal/70 leading-relaxed mb-8 text-lg">
              Whether it&apos;s a group of friends, a family reunion, or a
              corporate incentive trip — we build the experience around your
              people. Private lodges, exclusive game drives, and a journey
              that bonds.
            </p>
            <a
              href="#book"
              className="inline-flex items-center gap-2 bg-earth hover:bg-earth-light text-ivory px-8 py-4 text-sm tracking-widest uppercase font-medium transition-colors rounded-sm"
            >
              Enquire for Groups
            </a>
          </div>

          {/* Right: perks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PERKS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-ivory p-6 rounded-sm">
                <div className="bg-earth/10 rounded-sm p-2.5 w-fit mb-4">
                  <Icon size={20} className="text-earth" />
                </div>
                <h3 className="font-serif text-forest text-xl mb-2">{title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
