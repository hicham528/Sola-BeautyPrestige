import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sparkles, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface NavbarProps {
  onBookClick: () => void;
  scrolled?: boolean;
}

export default function Navbar({ onBookClick, scrolled: externalScrolled }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      // Detect active section
      const sections = ["about", "services", "gallery", "team", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop - 100 && scrollPosition < offsetTop + offsetHeight - 100) {
            setActiveSection(section);
            break;
          }
        }
      }
      if (scrollPosition < 100) setActiveSection("");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#", id: "" },
    { name: "About", href: "#about", id: "about" },
    { name: "Services", href: "#services", id: "services" },
    { name: "Gallery", href: "#gallery", id: "gallery" },
    { name: "Team", href: "#team", id: "team" },
    { name: "Contact", href: "#contact", id: "contact" }
  ];

  const scrollToSection = (href: string, id: string) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("");
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveSection(id);
      }
    }
    setIsMobileMenuOpen(false);
  };

  const isActive = (id: string) => {
    if (id === "" && activeSection === "") return true;
    return activeSection === id;
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-xl shadow-2xl border-b border-[#C6A43F]/10 py-2"
            : "bg-gradient-to-b from-black/30 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              onClick={() => scrollToSection("#", "")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <motion.div 
                className="relative w-10 h-10 rounded-full flex items-center justify-center overflow-hidden"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C6A43F] to-[#D4B55A]"></div>
                <div className="absolute inset-[2px] bg-white/10 rounded-full"></div>
                <Sparkles className="relative w-5 h-5 text-white z-10" />
              </motion.div>
              <div className="hidden sm:block">
                <div className={`transition-all duration-300 font-light tracking-tight ${
                  isScrolled ? "text-[#1A1A1A]" : "text-white"
                }`}>
                  <span className="text-xl font-medium">Sola Beauty</span>
                  <span className="text-xl text-[#C6A43F] ml-1 font-medium">Prestige</span>
                </div>
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href, link.id)}
                  className={`relative px-4 py-2 transition-all duration-300 rounded-full text-sm font-medium tracking-wide ${
                    isScrolled 
                      ? isActive(link.id)
                        ? "text-[#C6A43F]"
                        : "text-[#4A4A4A] hover:text-[#1A1A1A]"
                      : isActive(link.id)
                      ? "text-[#C6A43F]"
                      : "text-white/80 hover:text-white"
                  } group`}
                >
                  {link.name}
                  {/* Active indicator */}
                  {isActive(link.id) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#C6A43F] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {/* Hover effect */}
                  <span className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    isScrolled ? "bg-black/5" : "bg-white/10"
                  } opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100`}></span>
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBookClick}
                className="group relative bg-[#C6A43F] text-[#1A1A1A] px-7 py-2.5 rounded-full transition-all duration-300 shadow-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2 text-sm font-medium tracking-wide">
                  Book Now
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#D4B55A] to-[#C6A43F] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-full transition-all duration-300 ${
                isScrolled 
                  ? "text-[#1A1A1A] hover:bg-gray-100" 
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-md" 
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[320px] bg-white shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#C6A43F] to-[#D4B55A] rounded-2xl flex items-center justify-center shadow-lg">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-[#1A1A1A] text-lg font-medium tracking-tight">
                          Sola Beauty
                        </div>
                        <div className="text-[#C6A43F] text-sm font-medium">Prestige</div>
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
                      aria-label="Close menu"
                    >
                      <X className="w-5 h-5 text-[#1A1A1A]" />
                    </motion.button>
                  </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 p-6">
                  <div className="space-y-1">
                    {navLinks.map((link, index) => (
                      <motion.button
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => scrollToSection(link.href, link.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                          isActive(link.id)
                            ? "bg-[#C6A43F]/10 text-[#C6A43F]"
                            : "text-[#4A4A4A] hover:bg-gray-50 hover:text-[#1A1A1A]"
                        }`}
                      >
                        <span className="font-medium">{link.name}</span>
                        {isActive(link.id) && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-1.5 h-1.5 rounded-full bg-[#C6A43F]"
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </nav>

                {/* CTA Button */}
                <div className="p-6 border-t border-gray-100">
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      onBookClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-[#C6A43F] text-[#1A1A1A] px-6 py-4 rounded-2xl font-medium tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                  >
                    <span>Book Appointment</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  {/* Contact info in mobile menu */}
                  <div className="mt-6 pt-4 text-center">
                    <p className="text-xs text-[#4A4A4A]/50 tracking-wide">
                      Premium Beauty Experience Since 2015
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}