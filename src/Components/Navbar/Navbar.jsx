import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Results", href: "#results" },
    { label: "Packages", href: "#packages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,15,30,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #E2BC6A)",
              }}
            >
              <span
                className="font-bold text-sm"
                style={{
                  color: "#0A0F1E",
                  fontFamily: "Playfair Display, serif",
                }}
              >
                PE
              </span>
            </div>
            <span
              className="font-bold text-lg text-white"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              PrimEdge <span style={{ color: "#C9A84C" }}>Digitals</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "#94A3B8" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/447403011267"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 rounded transition-all duration-200"
              style={{ border: "1px solid #C9A84C", color: "#C9A84C" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C9A84C";
                e.currentTarget.style.color = "#0A0F1E";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#C9A84C";
              }}
            >
              WhatsApp
            </a>
            <a
              href="https://calendly.com/YOUR_LINK"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 rounded font-semibold transition-all duration-200"
              style={{ background: "#C9A84C", color: "#0A0F1E" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#E2BC6A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#C9A84C";
              }}
            >
              Book Free Audit
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-4 py-6 flex flex-col gap-4"
          style={{ background: "#0D1526", borderTop: "1px solid #1E2D45" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base py-2"
              style={{ color: "#94A3B8", borderBottom: "1px solid #1E2D45" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://calendly.com/YOUR_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center py-3 rounded font-semibold text-sm"
            style={{ background: "#C9A84C", color: "#0A0F1E" }}
          >
            Book Free Audit
          </a>
          <a
            href="https://wa.me/447403011267"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center py-3 rounded font-semibold text-sm"
            style={{ border: "1px solid #C9A84C", color: "#C9A84C" }}
          >
            WhatsApp Us
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
