"use client";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Collections", href: "#packages" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Groups", href: "#groups" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-forest/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            className="font-serif text-ivory text-2xl lg:text-3xl font-medium tracking-wide"
          >
            Safari<span className="text-earth-light">Greens</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-ivory/80 hover:text-ivory text-sm tracking-widest uppercase font-sans transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+15552345678"
              className="text-ivory/70 text-sm hover:text-ivory transition-colors"
            >
              +1 (555) 234-5678
            </a>
            <a
              href="#book"
              className="bg-earth hover:bg-earth-light text-ivory px-6 py-2.5 text-sm tracking-widest uppercase font-medium transition-colors rounded-sm"
            >
              Book a Tour
            </a>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-ivory p-2"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-forest flex flex-col p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="font-serif text-ivory text-2xl">
              Safari<span className="text-earth-light">Greens</span>
            </span>
            <button onClick={close} className="text-ivory" aria-label="Close">
              <X size={28} />
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={close}
                className="text-ivory text-3xl font-serif flex items-center gap-3 group"
              >
                {l.label}
                <ChevronRight
                  size={20}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </a>
            ))}
            <a
              href="#book"
              onClick={close}
              className="mt-6 bg-earth text-ivory px-8 py-4 text-center text-sm tracking-widest uppercase font-medium rounded-sm"
            >
              Book a Tour
            </a>
          </nav>
          <div className="mt-auto text-ivory/50 text-sm">
            <p>info@safarigreens.com</p>
            <p>+1 (555) 234-5678</p>
          </div>
        </div>
      )}
    </>
  );
}
