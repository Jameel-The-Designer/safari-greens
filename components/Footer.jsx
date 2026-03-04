import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-ivory">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="font-serif text-3xl mb-4">
            Safari<span className="text-earth-light">Greens</span>
          </div>
          <p className="text-ivory/60 text-sm leading-relaxed max-w-xs">
            Personally hosted, door-to-door journeys to South Africa and Zimbabwe.
            35+ years of experience. Every detail attended to.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-xs tracking-widest uppercase text-ivory/40 mb-6">
            Explore
          </h4>
          <ul className="space-y-3 text-sm text-ivory/70">
            {[
              ["Collections", "#packages"],
              ["Experiences", "#experiences"],
              ["Gallery", "#gallery"],
              ["About", "#about"],
              ["Private Groups", "#groups"],
              ["Book a Tour", "#book"],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="hover:text-ivory transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs tracking-widest uppercase text-ivory/40 mb-6">
            Contact
          </h4>
          <ul className="space-y-4 text-sm text-ivory/70">
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-earth-light flex-shrink-0" />
              <a
                href="mailto:info@safarigreens.com"
                className="hover:text-ivory transition-colors"
              >
                info@safarigreens.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-earth-light flex-shrink-0" />
              <a
                href="tel:+15552345678"
                className="hover:text-ivory transition-colors"
              >
                +1 (555) 234-5678
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-earth-light flex-shrink-0 mt-0.5" />
              <span>Massachusetts, USA · South Africa · Zimbabwe</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ivory/30">
          <p>© 2026 Safari Greens, Inc. All rights reserved.</p>
          <p>Personally hosted since 1990</p>
        </div>
      </div>
    </footer>
  );
}
