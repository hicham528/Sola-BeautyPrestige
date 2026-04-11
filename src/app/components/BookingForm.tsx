import { motion, AnimatePresence } from "motion/react";
import { Calendar, User, Phone, Sparkles, Clock, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function BookingForm({ onSuccess }: { onSuccess?: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device for better UX
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const services = [
    { value: "hair-styling", label: "Hair Styling", duration: "45-60 min", price: "250 MAD" },
    { value: "balayage", label: "Balayage & Coloring", duration: "2-3 hours", price: "800 MAD" },
    { value: "facial", label: "Facial Treatments", duration: "60 min", price: "350 MAD" },
    { value: "hair-treatment", label: "Hair Treatments", duration: "30-45 min", price: "300 MAD" },
    { value: "waxing", label: "Waxing", duration: "30 min", price: "150 MAD" },
    { value: "laser", label: "Laser Hair Removal", duration: "30-60 min", price: "500 MAD" }
  ];

  const timeSlots = [
    "09:00", "10:00", "11:00", "12:00", "13:00", 
    "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
  ];

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.length < 2) return "Name must be at least 2 characters";
        return "";
      case "phone":
        if (!value.trim()) return "Phone number is required";
        if (!/^[0-9+\s\-()]{10,}$/.test(value)) return "Valid phone number required";
        return "";
      case "service":
        if (!value) return "Please select a service";
        return "";
      case "date":
        if (!value) return "Please select a date";
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) return "Please select a future date";
        return "";
      case "time":
        if (!value) return "Please select a time";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const fields = ["name", "phone", "service", "date", "time"];
    
    fields.forEach(field => {
      const error = validateField(field, formData[field as keyof typeof formData]);
      if (error) newErrors[field] = error;
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll to first error on mobile
      if (isMobile) {
        const firstError = document.querySelector('.text-red-500');
        firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const selectedService = services.find(s => s.value === formData.service);
    
    const message = `🌟 *New Booking Request - Sola Beauty Prestige* 🌟\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `📋 *Client Information*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `💅 *Booking Details*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `✨ *Service:* ${selectedService?.label || formData.service}\n` +
      `⏱️ *Duration:* ${selectedService?.duration || "N/A"}\n` +
      `💰 *Price:* ${selectedService?.price || "N/A"}\n` +
      `📅 *Date:* ${formData.date}\n` +
      `🕐 *Time:* ${formData.time}\n\n`;
    
    const finalMessage = formData.message 
      ? message + `━━━━━━━━━━━━━━━━━━━━\n💬 *Additional Notes:*\n${formData.message}\n`
      : message;
    
    const whatsappUrl = `https://wa.me/212764999811?text=${encodeURIComponent(finalMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitting(false);
    onSuccess?.();
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="relative bg-white rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl overflow-hidden"
    >
      {/* Decorative Header */}
      <div className="absolute top-0 left-0 right-0 h-1 md:h-2 bg-gradient-to-r from-[#C6A43F] via-[#D4B55A] to-[#C6A43F]"></div>
      
      <div className="p-5 md:p-8 lg:p-10">
        {/* Form Header */}
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#C6A43F]/10 to-[#D4B55A]/10 rounded-xl md:rounded-2xl mb-3 md:mb-4">
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-[#C6A43F]" />
          </div>
          <h3 className="text-xl md:text-2xl font-light text-[#1A1A1A]">Secure Your Appointment</h3>
          <p className="text-[#4A4A4A]/60 text-xs md:text-sm mt-1">Fill in your details below</p>
        </div>

        {/* Form Fields - Single column on mobile */}
        <div className="grid grid-cols-1 gap-5 md:gap-6">
          {/* Name Field */}
          <div className="relative">
            <label className="block mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              Full Name <span className="text-[#C6A43F]">*</span>
            </label>
            <div className={`relative transition-all duration-300 ${errors.name && touched.name ? 'ring-2 ring-red-500/20 rounded-xl md:rounded-2xl' : ''}`}>
              <User className={`absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 transition-colors duration-300 ${
                errors.name && touched.name ? 'text-red-400' : 'text-[#C6A43F]'
              }`} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className="w-full pl-9 md:pl-12 pr-3 md:pr-4 py-3 md:py-4 bg-[#F9F6F0] border-2 border-transparent rounded-xl md:rounded-2xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 text-[#1A1A1A] text-sm md:text-base placeholder:text-[#4A4A4A]/40"
                placeholder="Your full name"
              />
            </div>
            <AnimatePresence>
              {errors.name && touched.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-red-500 text-xs mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.name}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Phone Field */}
          <div className="relative">
            <label className="block mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              Phone Number <span className="text-[#C6A43F]">*</span>
            </label>
            <div className={`relative transition-all duration-300 ${errors.phone && touched.phone ? 'ring-2 ring-red-500/20 rounded-xl md:rounded-2xl' : ''}`}>
              <Phone className={`absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 transition-colors duration-300 ${
                errors.phone && touched.phone ? 'text-red-400' : 'text-[#C6A43F]'
              }`} />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className="w-full pl-9 md:pl-12 pr-3 md:pr-4 py-3 md:py-4 bg-[#F9F6F0] border-2 border-transparent rounded-xl md:rounded-2xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 text-[#1A1A1A] text-sm md:text-base placeholder:text-[#4A4A4A]/40"
                placeholder="06 12 34 56 78"
                inputMode="tel"
              />
            </div>
            <AnimatePresence>
              {errors.phone && touched.phone && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-red-500 text-xs mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.phone}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Service Field */}
          <div className="relative">
            <label className="block mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              Select Service <span className="text-[#C6A43F]">*</span>
            </label>
            <div className={`relative transition-all duration-300 ${errors.service && touched.service ? 'ring-2 ring-red-500/20 rounded-xl md:rounded-2xl' : ''}`}>
              <Sparkles className={`absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 transition-colors duration-300 ${
                errors.service && touched.service ? 'text-red-400' : 'text-[#C6A43F]'
              }`} />
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className="w-full pl-9 md:pl-12 pr-8 md:pr-4 py-3 md:py-4 bg-[#F9F6F0] border-2 border-transparent rounded-xl md:rounded-2xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 appearance-none cursor-pointer text-[#1A1A1A] text-sm md:text-base"
              >
                <option value="">Choose a service</option>
                {services.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label} - {service.price} ({service.duration})
                  </option>
                ))}
              </select>
              {/* Custom dropdown arrow */}
              <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-[#4A4A4A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <AnimatePresence>
              {errors.service && touched.service && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-red-500 text-xs mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.service}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Date Field */}
          <div className="relative">
            <label className="block mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              Preferred Date <span className="text-[#C6A43F]">*</span>
            </label>
            <div className={`relative transition-all duration-300 ${errors.date && touched.date ? 'ring-2 ring-red-500/20 rounded-xl md:rounded-2xl' : ''}`}>
              <Calendar className={`absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 transition-colors duration-300 ${
                errors.date && touched.date ? 'text-red-400' : 'text-[#C6A43F]'
              }`} />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                onBlur={handleBlur}
                min={getMinDate()}
                required
                className="w-full pl-9 md:pl-12 pr-3 md:pr-4 py-3 md:py-4 bg-[#F9F6F0] border-2 border-transparent rounded-xl md:rounded-2xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 cursor-pointer text-[#1A1A1A] text-sm md:text-base"
              />
            </div>
            <AnimatePresence>
              {errors.date && touched.date && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-red-500 text-xs mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.date}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Time Field */}
          <div className="relative">
            <label className="block mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              Preferred Time <span className="text-[#C6A43F]">*</span>
            </label>
            <div className={`relative transition-all duration-300 ${errors.time && touched.time ? 'ring-2 ring-red-500/20 rounded-xl md:rounded-2xl' : ''}`}>
              <Clock className={`absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 transition-colors duration-300 ${
                errors.time && touched.time ? 'text-red-400' : 'text-[#C6A43F]'
              }`} />
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className="w-full pl-9 md:pl-12 pr-8 md:pr-4 py-3 md:py-4 bg-[#F9F6F0] border-2 border-transparent rounded-xl md:rounded-2xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 appearance-none cursor-pointer text-[#1A1A1A] text-sm md:text-base"
              >
                <option value="">Select a time slot</option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-[#4A4A4A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <AnimatePresence>
              {errors.time && touched.time && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-red-500 text-xs mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.time}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Additional Notes */}
          <div className="relative">
            <label className="block mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              Additional Notes (Optional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={isMobile ? 2 : 3}
              className="w-full px-4 py-3 md:py-4 bg-[#F9F6F0] border-2 border-transparent rounded-xl md:rounded-2xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 text-[#1A1A1A] text-sm md:text-base placeholder:text-[#4A4A4A]/40 resize-none"
              placeholder="Any special requests or questions?"
            />
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={!isMobile ? { scale: 1.01, boxShadow: "0 20px 40px rgba(198, 164, 63, 0.25)" } : {}}
          whileTap={{ scale: 0.98 }}
          className={`relative w-full mt-6 md:mt-8 py-3.5 md:py-5 rounded-xl md:rounded-2xl transition-all duration-300 overflow-hidden group ${
            isSubmitting 
              ? "bg-gray-400 cursor-not-allowed" 
              : "bg-gradient-to-r from-[#C6A43F] to-[#D4B55A] active:shadow-lg"
          }`}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 text-[#1A1A1A] font-medium text-sm md:text-base">
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-[#1A1A1A] border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden xs:inline">Book Appointment via WhatsApp</span>
                <span className="xs:hidden">Book via WhatsApp</span>
                <CheckCircle className="w-4 h-4 md:w-5 md:h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-[#D4B55A] to-[#C6A43F] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </motion.button>

        <p className="text-center text-[#4A4A4A]/50 text-xs mt-4 flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3" />
          You'll be redirected to WhatsApp to confirm your booking
        </p>
      </div>
    </motion.form>
  );
}