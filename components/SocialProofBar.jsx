import { Shield, Clock, Star, Users } from "lucide-react";

const ITEMS = [
  { icon: Star, text: "5-Star rated by 500+ travellers" },
  { icon: Clock, text: "Response within 24 hours" },
  { icon: Shield, text: "Fully hosted door-to-door" },
  { icon: Users, text: "Groups of 4–16 only" },
];

export default function SocialProofBar() {
  return (
    <div className="bg-ivory-dark border-y border-ivory py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <Icon size={18} className="text-earth flex-shrink-0" />
              <span className="text-sm text-charcoal/70">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
