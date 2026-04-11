import { motion } from "motion/react";
import { Calendar } from "lucide-react";
import { useEffect, useState } from "react";

interface StickyBookingButtonProps {
  onClick: () => void;
}

export default function StickyBookingButton({ onClick }: StickyBookingButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.button
      initial={{ y: 100, opacity: 0 }}
      animate={{
        y: isVisible ? 0 : 100,
        opacity: isVisible ? 1 : 0
      }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-[var(--gold)] text-[var(--dark)] p-4 rounded-full shadow-2xl hover:shadow-[var(--gold)]/50 z-40 md:hidden flex items-center gap-2 hover:scale-110 transition-all duration-300"
      style={{ display: isVisible ? "flex" : "none" }}
    >
      <Calendar className="w-6 h-6" />
      <span className="pr-2">Book Now</span>
    </motion.button>
  );
}
