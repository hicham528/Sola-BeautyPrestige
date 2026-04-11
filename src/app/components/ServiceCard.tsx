import { motion } from "motion/react";
import { LucideIcon, Clock, Tag } from "lucide-react";

interface ServiceCardProps {
  service: {
    title: string;
    description: string;
    image: string;
    icon: LucideIcon;
    duration?: string;
    price?: string;
  };
  index: number;
  onBook: () => void;
}

export default function ServiceCard({ service, index, onBook }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        delay: index * 0.1, 
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      whileHover={{ y: -12 }}
      className="group relative"
    >
      {/* Main Card */}
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
        {/* Image Container */}
        <div className="relative h-72 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
          
          {/* Icon Badge */}
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
            className="absolute top-5 right-5 w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 group-hover:bg-[#C6A43F] group-hover:border-[#C6A43F] transition-all duration-400 shadow-lg"
          >
            <Icon className="w-7 h-7 text-white transition-transform duration-300 group-hover:scale-110" />
          </motion.div>

          {/* Price & Duration Badges */}
          <div className="absolute bottom-5 left-5 right-5 flex gap-2 flex-wrap">
            {service.price && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/20"
              >
                <Tag className="w-3.5 h-3.5 text-[#C6A43F]" />
                <span className="text-white text-sm font-medium">{service.price}</span>
              </motion.div>
            )}
            {service.duration && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.35 }}
                className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/20"
              >
                <Clock className="w-3.5 h-3.5 text-[#C6A43F]" />
                <span className="text-white text-sm font-medium">{service.duration}</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 relative bg-white">
          {/* Decorative line */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 50 }}
            transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
            className="h-0.5 bg-[#C6A43F] mb-4 rounded-full"
          />
          
          <h3 className="text-2xl font-light mb-3 text-[#1A1A1A] group-hover:text-[#C6A43F] transition-colors duration-300 tracking-tight">
            {service.title}
          </h3>
          
          <p className="text-[#4A4A4A]/70 mb-6 font-light leading-relaxed text-sm">
            {service.description}
          </p>

          {/* Book Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBook}
            className="relative w-full bg-[#1A1A1A] text-white py-3.5 rounded-xl overflow-hidden group/btn transition-all duration-300 shadow-md"
          >
            {/* Button Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#C6A43F] to-[#D4B55A] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out"></div>
            
            {/* Button Content */}
            <span className="relative z-10 flex items-center justify-center gap-2 text-sm font-medium tracking-wide">
              Book Experience
              <svg 
                className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </motion.button>
        </div>

        {/* Hover Border Effect */}
        <div className="absolute inset-0 border-2 border-[#C6A43F] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      </div>

      {/* Glow Effect on Hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#C6A43F]/0 via-[#C6A43F]/20 to-[#C6A43F]/0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </motion.div>
  );
}