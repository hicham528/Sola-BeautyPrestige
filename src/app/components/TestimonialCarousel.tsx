import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface Testimonial {
  name: string;
  text: string;
  rating: number;
  role?: string;
  image?: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  autoPlay?: boolean;
  interval?: number;
}

export default function TestimonialCarousel({ 
  testimonials, 
  autoPlay = true, 
  interval = 5000 
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(autoPlay), 5000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      nextSlide();
    }, interval);

    return () => clearInterval(timer);
  }, [isAutoPlaying, currentIndex, interval]);

  // Pause autoplay on hover
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(autoPlay);

  return (
    <div 
      className="relative max-w-5xl mx-auto px-4"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main Carousel Container */}
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Quote Icon Background */}
        <div className="absolute top-8 left-8 opacity-5 pointer-events-none">
          <Quote className="w-24 h-24 text-[#1A1A1A]" />
        </div>
        <div className="absolute bottom-8 right-8 opacity-5 pointer-events-none transform rotate-180">
          <Quote className="w-24 h-24 text-[#1A1A1A]" />
        </div>

        {/* Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="p-8 md:p-12 lg:p-16"
          >
            {/* Client Image (Optional) */}
            {testimonials[currentIndex].image && (
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#C6A43F]/20 shadow-lg">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#C6A43F] rounded-full flex items-center justify-center">
                    <Quote className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            )}

            {/* Rating Stars */}
            <div className="flex justify-center gap-1.5 mb-8">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 300 }}
                >
                  <Star 
                    className={`w-6 h-6 transition-all duration-300 ${
                      i < testimonials[currentIndex].rating
                        ? "fill-[#C6A43F] text-[#C6A43F]"
                        : "fill-gray-200 text-gray-200"
                    }`}
                  />
                </motion.div>
              ))}
            </div>

            {/* Testimonial Text */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xl md:text-2xl lg:text-3xl text-[#4A4A4A] text-center font-light leading-relaxed mb-8"
            >
              "{testimonials[currentIndex].text}"
            </motion.p>

            {/* Client Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center"
            >
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#C6A43F] to-transparent mx-auto mb-4"></div>
              <p className="text-xl font-medium text-[#1A1A1A] mb-1">
                {testimonials[currentIndex].name}
              </p>
              {testimonials[currentIndex].role && (
                <p className="text-sm text-[#4A4A4A]/60 font-light">
                  {testimonials[currentIndex].role}
                </p>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-[#C6A43F] hover:text-white transition-all duration-300 group z-10"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-[#C6A43F] hover:text-white transition-all duration-300 group z-10"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 pb-8 pt-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="group focus:outline-none"
              aria-label={`Go to testimonial ${index + 1}`}
            >
              <motion.div
                animate={{
                  width: currentIndex === index ? 32 : 8,
                  backgroundColor: currentIndex === index ? "#C6A43F" : "#D1D5DB"
                }}
                transition={{ duration: 0.3 }}
                className="h-2 rounded-full group-hover:bg-[#C6A43F]/60 transition-colors"
                style={{ width: currentIndex === index ? 32 : 8 }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar (Optional) */}
      {isAutoPlaying && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: interval / 1000, ease: "linear", repeat: Infinity }}
            className="h-full bg-[#C6A43F] rounded-full"
          />
        </div>
      )}
    </div>
  );
}