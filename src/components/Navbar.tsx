import { motion } from "motion/react";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar({ onBook }: { onBook: (carName: string) => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Our Fleet", href: "#fleet" },
    { name: "Why Us", href: "#why-us" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                D
              </div>
              <span className={`text-xl font-display font-bold tracking-tight ${isScrolled ? "text-brand-secondary" : "text-white"}`}>
                Driveaway <span className="text-brand-primary">Car Rental</span>
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-primary ${
                  isScrolled ? "text-brand-secondary" : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => onBook("")}
              className="bg-brand-primary hover:bg-brand-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-brand-primary/20 cursor-pointer"
            >
              <MessageCircle size={18} />
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? "text-brand-secondary" : "text-white"}`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white absolute top-full left-0 right-0 shadow-xl border-t border-gray-100 py-6 px-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-brand-secondary hover:text-brand-primary py-2 border-b border-gray-50"
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-4">
            <button
              onClick={() => {
                onBook("");
                setIsMobileMenuOpen(false);
              }}
              className="bg-brand-primary text-white text-center py-4 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle size={20} />
              Book Now
            </button>
            <a
              href="tel:+630000000000"
              className="bg-brand-secondary text-white text-center py-4 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call +63 000 000 0000
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
