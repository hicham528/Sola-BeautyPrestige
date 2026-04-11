import { motion, useScroll, useTransform } from "motion/react";
import {
  Sparkles,
  Scissors,
  Palette,
  Heart,
  Star,
  MapPin,
  Phone,
  Instagram,
  Clock,
  ChevronRight,
  Award,
  Shield,
  Users,
  Calendar,
  CheckCircle,
  ArrowUp,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import ServiceCard from "./components/ServiceCard";
import TestimonialCarousel from "./components/TestimonialCarousel";
import GallerySection from "./components/GallerySection";
import BookingForm from "./components/BookingForm";
import StickyBookingButton from "./components/StickyBookingButton";

export default function App() {
  const [showBooking, setShowBooking] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const mainRef = useRef(null);

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const services = [
    {
      title: "Hair Styling",
      description: "Expert brushing, cutting, and styling for every occasion",
      image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600",
      icon: Scissors,
      duration: "45-60 min",
      price: "250 MAD",
    },
    {
      title: "Balayage & Coloring",
      description: "Natural, sun-kissed highlights with premium products",
      image: "https://images.unsplash.com/photo-1560869713-bf165a9cfac1?w=600",
      icon: Palette,
      duration: "2-3 hours",
      price: "800 MAD",
    },
    {
      title: "Facial Treatments",
      description: "Customized skincare for radiant, glowing results",
      image:
        "https://images.unsplash.com/photo-1684014286330-ddbeb4a40c92?w=600",
      icon: Sparkles,
      duration: "60 min",
      price: "350 MAD",
    },
    {
      title: "Hair Treatments",
      description: "Deep conditioning, keratin, and repair solutions",
      image:
        "https://images.unsplash.com/photo-1672788725446-c303ec2b318e?w=600",
      icon: Heart,
      duration: "30-45 min",
      price: "300 MAD",
    },
    {
      title: "Waxing",
      description: "Gentle, precise hair removal for smooth skin",
      image:
        "https://images.unsplash.com/photo-1531299204812-e6d44d9a185c?w=600",
      icon: Sparkles,
      duration: "30 min",
      price: "150 MAD",
    },
    {
      title: "Laser Hair Removal",
      description: "Advanced technology for permanent results",
      image:
        "https://images.unsplash.com/photo-1516815989420-9cb5ef0fce78?w=600",
      icon: Star,
      duration: "30-60 min",
      price: "500 MAD",
    },
  ];

  const testimonials = [
    {
      name: "Amira Benali",
      text: "An exceptional experience! The team's attention to detail and professionalism is unmatched. My balayage turned out perfectly.",
      rating: 5,
      role: "Regular Client",
    },
    {
      name: "Leila Mansouri",
      text: "The most luxurious salon in Kenitra. From the warm welcome to the flawless service, everything exceeded my expectations.",
      rating: 5,
      role: "Beauty Enthusiast",
    },
    {
      name: "Sofia Alami",
      text: "I've found my forever salon! The expertise, products, and ambiance are truly world-class. Highly recommend!",
      rating: 5,
      role: "VIP Client",
    },
  ];

  const team = [
    {
      name: "Imane",
      role: "Expert Coloriste",
      image:
        "https://images.unsplash.com/photo-1707720531504-ce087725861a?w=400",
      specialty: "Balayage & Color",
    },
    {
      name: "Yasmine",
      role: "Hair Stylist Senior",
      image:
        "https://images.unsplash.com/photo-1659355750609-7f3d2c912c3e?w=400",
      specialty: "Hair Styling",
    },
    {
      name: "Nadia",
      role: "Esthéticienne",
      image:
        "https://images.unsplash.com/photo-1711274093295-3ee90bc73806?w=400",
      specialty: "Skincare",
    },
  ];

  const features = [
    { icon: Award, text: "Certified Experts" },
    { icon: Shield, text: "Premium Products" },
    { icon: Users, text: "Personalized Service" },
    { icon: Sparkles, text: "Luxury Experience" },
  ];

  return (
    <div ref={mainRef} className="min-h-screen bg-white">
      <Navbar onBookClick={() => setShowBooking(true)} scrolled={scrolled} />

      {/* Hero Section - Enhanced */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1633681138600-295fcd688876?w=1920"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-woman-getting-her-hair-done-in-a-salon-32836-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-8"
            >
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2.5">
                <Sparkles className="w-4 h-4 text-[#C6A43F]" />
                <span className="text-white/95 text-sm tracking-wide font-medium">
                  Since 2015 • Premium Beauty Experience
                </span>
              </div>
            </motion.div>

            <motion.h1
              className="text-7xl lg:text-8xl mb-8 text-white leading-[1.1] font-light tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Reveal Your
              <span className="block text-[#C6A43F] font-medium">
                Natural Elegance
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-white/80 mb-12 font-light max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Where artistry meets luxury. Experience personalized beauty
              treatments in an atmosphere of refined elegance.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(198, 164, 63, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowBooking(true)}
                className="group bg-[#C6A43F] text-black px-10 py-4 rounded-full hover:bg-[#D4B55A] transition-all duration-300 shadow-2xl flex items-center justify-center gap-2 text-lg font-medium"
              >
                Book Your Experience
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full hover:bg-white/20 transition-all duration-300 text-lg font-medium"
              >
                Explore Services
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer"
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <div className="w-7 h-12 border-2 border-white/40 rounded-full flex justify-center p-2 hover:border-[#C6A43F] transition-colors">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-[#C6A43F] rounded-full"
            />
          </div>
        </motion.div>
      </section>

     {/* About Section - Enhanced */}
<section
  id="about"
  className="py-32 bg-gradient-to-b from-white to-[#F9F6F0] relative overflow-hidden"
>
  {/* Background Decorative Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-20 right-20 w-96 h-96 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C6A43F]/3 rounded-full blur-3xl"></div>
  </div>

  {/* Decorative Line Pattern */}
  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C6A43F]/20 to-transparent"></div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center max-w-4xl mx-auto mb-16"
    >
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[#C6A43F] text-sm uppercase tracking-wider font-semibold mb-4 block inline-flex items-center gap-2"
      >
        <span className="w-8 h-0.5 bg-[#C6A43F]"></span>
        Welcome to Excellence
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-6xl lg:text-7xl mb-8 text-[#1A1A1A] font-light tracking-tight"
      >
        Sola Beauty{" "}
        <span className="text-[#C6A43F] font-medium">Prestige</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-xl text-[#4A4A4A] font-light leading-relaxed"
      >
        Redefining beauty standards in Kenitra through exceptional
        craftsmanship, premium products, and an unwavering commitment to
        your satisfaction.
      </motion.p>
    </motion.div>

    {/* Story Section */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="max-w-4xl mx-auto mb-20"
    >
      <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-[#C6A43F]/10 shadow-lg">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h3 className="text-2xl font-light text-[#1A1A1A] mb-4">
              Our <span className="text-[#C6A43F] font-medium">Story</span>
            </h3>
            <p className="text-[#4A4A4A]/80 leading-relaxed mb-4">
              Founded with a vision to bring world-class beauty services to Kenitra, 
              Sola Beauty Prestige has become a sanctuary for those seeking 
              transformation and rejuvenation.
            </p>
            <p className="text-[#4A4A4A]/80 leading-relaxed">
              We believe that beauty is not just about appearance—it's about 
              confidence, self-care, and the art of feeling extraordinary.
            </p>
          </div>
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-[#C6A43F] to-[#D4B55A] rounded-2xl flex items-center justify-center shadow-xl">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -inset-2 bg-[#C6A43F]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>

    {/* Features Grid */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-[#C6A43F]/10 to-[#C6A43F]/5 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#C6A43F] transition-all duration-300">
            <feature.icon className="w-6 h-6 text-[#C6A43F] group-hover:text-white transition-all duration-300" />
          </div>
          <span className="text-[#1A1A1A] font-medium group-hover:text-[#C6A43F] transition-colors">
            {feature.text}
          </span>
        </motion.div>
      ))}
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
      {[
        {
          icon: Star,
          value: "4.9",
          label: "Client Rating",
          suffix: "/5",
          description: "Based on 250+ verified reviews"
        },
        {
          icon: Heart,
          value: "2,500+",
          label: "Happy Clients",
          suffix: "",
          description: "And growing every day"
        },
        {
          icon: Sparkles,
          value: "100%",
          label: "Satisfaction Rate",
          suffix: "",
          description: "Quality guaranteed"
        },
      ].map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          whileHover={{ y: -8 }}
          className="group relative"
        >
          <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
            {/* Hover Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#C6A43F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#C6A43F] to-[#D4B55A] rounded-2xl mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <stat.icon className="w-10 h-10 text-white" />
              </div>
              <div className="text-5xl font-light mb-2 text-[#1A1A1A]">
                {stat.value}
                <span className="text-lg text-[#4A4A4A]">{stat.suffix}</span>
              </div>
              <div className="text-[#4A4A4A] font-light tracking-wide mb-2">
                {stat.label}
              </div>
              <p className="text-xs text-[#4A4A4A]/50">
                {stat.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Values Section */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className="text-center"
    >
      <h3 className="text-3xl font-light text-[#1A1A1A] mb-8">
        Our Core <span className="text-[#C6A43F] font-medium">Values</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {[
          {
            title: "Excellence",
            description: "We strive for perfection in every service we provide",
            icon: Award
          },
          {
            title: "Innovation",
            description: "Staying ahead with the latest techniques and products",
            icon: Sparkles
          },
          {
            title: "Integrity",
            description: "Honest recommendations and transparent pricing",
            icon: Heart
          }
        ].map((value, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.6 }}
            className="p-6"
          >
            <div className="w-16 h-16 mx-auto bg-[#C6A43F]/10 rounded-2xl flex items-center justify-center mb-4">
              <value.icon className="w-8 h-8 text-[#C6A43F]" />
            </div>
            <h4 className="text-xl font-medium text-[#1A1A1A] mb-2">{value.title}</h4>
            <p className="text-[#4A4A4A]/70 text-sm">{value.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>

    {/* Decorative Bottom Border */}
    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C6A43F]/20 to-transparent"></div>
  </div>
</section>

   {/* Services Section - Enhanced */}
<section id="services" className="py-32 bg-white relative overflow-hidden">
  {/* Background Decorative Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[#C6A43F] text-sm uppercase tracking-wider font-semibold mb-4 block inline-flex items-center gap-2"
      >
        <span className="w-8 h-0.5 bg-[#C6A43F]"></span>
        Our Expertise
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-6xl lg:text-7xl mb-6 text-[#1A1A1A] font-light tracking-tight"
      >
        Signature{" "}
        <span className="text-[#C6A43F] font-medium">Treatments</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-xl text-[#4A4A4A] font-light max-w-2xl mx-auto"
      >
        Discover our curated selection of premium beauty services
      </motion.p>
    </motion.div>

    {/* Service Categories Filter (Optional) */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="flex justify-center gap-3 mb-12 flex-wrap"
    >
      {["All", "Hair", "Skincare", "Body"].map((category, idx) => (
        <motion.button
          key={idx}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            // Filter logic here
            const buttons = document.querySelectorAll('.category-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            const target = document.querySelector(`[data-category="${category.toLowerCase()}"]`);
            if (target) target.classList.add('active');
          }}
          className={`category-btn px-6 py-2.5 rounded-full capitalize transition-all duration-300 text-sm font-medium tracking-wide ${
            idx === 0 
              ? "bg-[#C6A43F] text-[#1A1A1A] shadow-lg shadow-[#C6A43F]/20 active" 
              : "bg-[#F9F6F0] text-[#4A4A4A] hover:bg-[#C6A43F]/10"
          }`}
          data-category={category.toLowerCase()}
        >
          {category}
        </motion.button>
      ))}
    </motion.div>

    {/* Services Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          service={service}
          index={index}
          onBook={() => setShowBooking(true)}
        />
      ))}
    </div>

    {/* View All Services CTA */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className="text-center mt-12 pt-8"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          const bookingSection = document.querySelector("#booking");
          if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: "smooth" });
          }
        }}
        className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#C6A43F] text-[#1A1A1A] rounded-full hover:bg-[#C6A43F] hover:text-white transition-all duration-300 group"
      >
        <span>View Complete Price List</span>
        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </motion.button>
    </motion.div>

    {/* Special Offer Banner */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6 }}
      className="mt-16 bg-gradient-to-r from-[#C6A43F]/10 to-[#D4B55A]/10 rounded-3xl p-8 border border-[#C6A43F]/20"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#C6A43F] rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-light text-[#1A1A1A] mb-1">First Visit Special</h3>
            <p className="text-[#4A4A4A]/70">Get 15% off on your first appointment</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowBooking(true)}
          className="px-8 py-3 bg-[#C6A43F] text-[#1A1A1A] rounded-full font-medium hover:bg-[#D4B55A] transition-all duration-300 shadow-lg shadow-[#C6A43F]/20 whitespace-nowrap"
        >
          Claim Offer
        </motion.button>
      </div>
    </motion.div>
  </div>
</section>

      {/* Gallery Section */}
      <div id="gallery">
        <GallerySection />
      </div>

    {/* Testimonials Section - Enhanced */}
<section className="py-32 bg-gradient-to-b from-white to-[#F9F6F0] relative overflow-hidden">
  {/* Background Decorative Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
  </div>

  {/* Decorative Quotes Pattern */}
  <div className="absolute inset-0 pointer-events-none opacity-5">
    <div className="absolute top-20 left-10 text-9xl font-serif">"</div>
    <div className="absolute bottom-20 right-10 text-9xl font-serif transform rotate-180">"</div>
  </div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[#C6A43F] text-sm uppercase tracking-wider font-semibold mb-4 block inline-flex items-center gap-2"
      >
        <span className="w-8 h-0.5 bg-[#C6A43F]"></span>
        Testimonials
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-6xl lg:text-7xl mb-6 text-[#1A1A1A] font-light tracking-tight"
      >
        What Our{" "}
        <span className="text-[#C6A43F] font-medium">Clients Say</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-xl text-[#4A4A4A] font-light max-w-2xl mx-auto"
      >
        Real experiences from our valued guests
      </motion.p>
    </motion.div>

    {/* Rating Summary */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="max-w-2xl mx-auto mb-12"
    >
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#C6A43F]/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C6A43F] text-[#C6A43F]" />
                ))}
              </div>
              <span className="text-[#1A1A1A] font-medium ml-2">4.9</span>
            </div>
            <p className="text-[#4A4A4A]/70 text-sm">
              Based on 250+ verified reviews
            </p>
          </div>
          
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-light text-[#1A1A1A]">98%</div>
              <p className="text-xs text-[#4A4A4A]/60">Would Return</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-light text-[#1A1A1A]">100%</div>
              <p className="text-xs text-[#4A4A4A]/60">Recommend Us</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-light text-[#1A1A1A]">500+</div>
              <p className="text-xs text-[#4A4A4A]/60">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>

    {/* Testimonial Carousel */}
    <TestimonialCarousel testimonials={testimonials} />

    {/* Write Review CTA */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className="text-center mt-12 pt-8"
    >
      <p className="text-[#4A4A4A] mb-4 font-light">Share your experience with us</p>
      <motion.a
        href="https://g.page/r/your-business-review"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#C6A43F] text-[#1A1A1A] rounded-full hover:bg-[#C6A43F] hover:text-white transition-all duration-300 group"
      >
        <Star className="w-4 h-4 group-hover:fill-white transition-colors" />
        <span>Write a Review</span>
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </motion.a>
    </motion.div>
  </div>
</section>

  {/* Team Section - Enhanced */}
<section id="team" className="py-32 bg-gradient-to-b from-white to-[#F9F6F0] relative overflow-hidden">
  {/* Background Decorative Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
    <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[#C6A43F] text-sm uppercase tracking-wider font-semibold mb-4 block inline-flex items-center gap-2"
      >
        <span className="w-8 h-0.5 bg-[#C6A43F]"></span>
        Artisans of Beauty
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-6xl lg:text-7xl mb-6 text-[#1A1A1A] font-light tracking-tight"
      >
        Meet Our{" "}
        <span className="text-[#C6A43F] font-medium">Experts</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-xl text-[#4A4A4A] font-light max-w-2xl mx-auto"
      >
        Passionate professionals dedicated to your transformation
      </motion.p>
    </motion.div>

    {/* Team Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto">
      {team.map((member, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          whileHover={{ y: -8 }}
          className="group relative"
        >
          {/* Card Container */}
          <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
            {/* Image Container */}
            <div className="relative overflow-hidden aspect-[3/4]">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {/* Social Links Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex justify-center gap-4">
                    {member.socialLinks ? (
                      <>
                        <motion.a
                          whileHover={{ scale: 1.1, y: -3 }}
                          href={member.socialLinks.instagram || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#C6A43F] transition-all duration-300"
                        >
                          <Instagram className="w-5 h-5 text-white" />
                        </motion.a>
                        <motion.a
                          whileHover={{ scale: 1.1, y: -3 }}
                          href={`https://wa.me/212764999811?text=Hi%20${member.name}%2C%20I%27d%20like%20to%20book%20an%20appointment%20with%20you`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#C6A43F] transition-all duration-300"
                        >
                          <Phone className="w-5 h-5 text-white" />
                        </motion.a>
                      </>
                    ) : (
                      <>
                        <motion.a
                          whileHover={{ scale: 1.1, y: -3 }}
                          href="#"
                          className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#C6A43F] transition-all duration-300"
                        >
                          <Instagram className="w-5 h-5 text-white" />
                        </motion.a>
                        <motion.a
                          whileHover={{ scale: 1.1, y: -3 }}
                          href="#"
                          className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#C6A43F] transition-all duration-300"
                        >
                          <Phone className="w-5 h-5 text-white" />
                        </motion.a>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Specialty Badge */}
              <div className="absolute top-4 left-4">
                <div className="bg-[#C6A43F] text-[#1A1A1A] px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                  {member.specialty}
                </div>
              </div>

              {/* Experience Badge (Optional) */}
              {member.experience && (
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm text-[#1A1A1A] px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                    {member.experience} yrs exp
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6 text-center">
              <h3 className="text-2xl font-light mb-1 text-[#1A1A1A] group-hover:text-[#C6A43F] transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-[#C6A43F] text-sm font-medium tracking-wide mb-3">
                {member.role}
              </p>
              
              {/* Bio */}
              {member.bio && (
                <p className="text-[#4A4A4A]/70 text-sm font-light leading-relaxed mt-3 pt-3 border-t border-gray-100">
                  {member.bio}
                </p>
              )}

              {/* Book Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const bookingSection = document.querySelector("#booking");
                  if (bookingSection) {
                    bookingSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="mt-4 w-full py-2.5 bg-[#1A1A1A] text-white rounded-xl text-sm font-medium hover:bg-[#C6A43F] hover:text-[#1A1A1A] transition-all duration-300"
              >
                Book with {member.name.split(' ')[0]}
              </motion.button>
            </div>
          </div>

          {/* Glow Effect on Hover */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#C6A43F]/0 via-[#C6A43F]/20 to-[#C6A43F]/0 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </motion.div>
      ))}
    </div>

    {/* Team CTA */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="text-center mt-16 pt-8"
    >
      <p className="text-[#4A4A4A] mb-4 font-light">Want to join our team of experts?</p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          window.location.href = "mailto:careers@solabeautyprestige.com";
        }}
        className="inline-flex items-center gap-2 text-[#C6A43F] hover:text-[#D4B55A] transition-colors font-medium group"
      >
        View Careers
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </motion.button>
    </motion.div>
  </div>
</section>

    {/* Booking Section - Enhanced */}
<section
  id="booking"
  className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-[#F9F6F0] to-white relative overflow-hidden"
>
  {/* Background Decorative Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#C6A43F]/5 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-5xl mx-auto px-5 md:px-6 lg:px-8">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-8 md:mb-12"
    >
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[#C6A43F] text-xs md:text-sm uppercase tracking-wider font-semibold mb-3 md:mb-4 block inline-flex items-center gap-2"
      >
        <span className="w-6 md:w-8 h-0.5 bg-[#C6A43F]"></span>
        Secure Your Moment
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl lg:text-7xl mb-4 md:mb-6 text-[#1A1A1A] font-light tracking-tight"
      >
        Book Your{" "}
        <span className="text-[#C6A43F] font-medium">Appointment</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-base md:text-xl text-[#4A4A4A] font-light max-w-2xl mx-auto px-4"
      >
        Reserve your transformative experience with us
      </motion.p>
    </motion.div>

    {/* Booking Form */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
    >
      <BookingForm />
    </motion.div>

    {/* WhatsApp Alternative - Mobile Optimized */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="text-center mt-8 md:mt-12"
    >
      {/* Divider */}
      <div className="relative mb-6 md:mb-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#4A4A4A]/10"></div>
        </div>
        <div className="relative flex justify-center text-xs md:text-sm">
          <span className="px-4 bg-transparent text-[#4A4A4A]/40 font-light">or</span>
        </div>
      </div>

      <p className="text-[#4A4A4A] mb-4 md:mb-6 font-light text-sm md:text-base">
        Connect with us instantly via WhatsApp
      </p>
      
      <motion.a
        href="https://wa.me/212764999811"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 211, 102, 0.3)" }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center justify-center gap-2 md:gap-3 bg-[#25D366] text-white px-6 md:px-10 py-3 md:py-5 rounded-full hover:bg-[#20BA5A] transition-all duration-300 shadow-xl text-sm md:text-lg font-medium group w-full sm:w-auto"
      >
        <svg
          className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform flex-shrink-0"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span className="hidden xs:inline">WhatsApp: 07 64 99 98 11</span>
        <span className="xs:hidden">Chat on WhatsApp</span>
      </motion.a>

      {/* Response Time Indicator */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-[#4A4A4A]/40 text-xs mt-4 flex items-center justify-center gap-1"
      >
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
        Usually responds within 5 minutes
      </motion.p>
    </motion.div>
  </div>
</section>

    {/* Contact Section - Enhanced */}
<section
  id="contact"
  className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] text-white relative overflow-hidden"
>
  {/* Background Decor */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#C6A43F]/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-[#C6A43F]/10 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-5 md:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-20">
      {/* Contact Info Column */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="mb-8 md:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#C6A43F] text-xs md:text-sm uppercase tracking-wider font-semibold mb-3 md:mb-4 block inline-flex items-center gap-2"
          >
            <span className="w-6 md:w-8 h-0.5 bg-[#C6A43F]"></span>
            Get in Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight mb-4 md:mb-6"
          >
            Visit <span className="text-[#C6A43F] font-medium">Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/50 text-sm md:text-base lg:text-lg font-light leading-relaxed"
          >
            Experience luxury beauty in the heart of Kenitra. Our doors
            are open to welcome you.
          </motion.p>
        </div>

        {/* Contact Cards */}
        <div className="space-y-4 md:space-y-6">
          {[
            {
              icon: MapPin,
              title: "Location",
              detail: "Kenitra Centre Ville, Morocco",
              link: null,
              action: "Get Directions",
              gradient: "from-[#C6A43F]/20 to-transparent",
              mobileAction: true
            },
            {
              icon: Phone,
              title: "Phone",
              detail: "07 64 99 98 11",
              link: "tel:0764999811",
              action: "Call Now",
              gradient: "from-[#C6A43F]/20 to-transparent",
              mobileAction: true
            },
            {
              icon: Clock,
              title: "Hours",
              detail: "Mon - Sat: 9:00 AM - 8:00 PM\nSunday: By Appointment",
              link: null,
              action: null,
              gradient: "from-[#C6A43F]/20 to-transparent",
              mobileAction: false
            },
            {
              icon: Instagram,
              title: "Follow Us",
              detail: "@solabeautyprestige",
              link: "https://instagram.com/solabeautyprestige",
              action: "Follow on Instagram",
              gradient: "from-[#C6A43F]/20 to-transparent",
              mobileAction: true
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ x: 5 }}
              className="group relative bg-white/5 backdrop-blur-sm rounded-xl md:rounded-2xl overflow-hidden border border-white/10 hover:border-[#C6A43F]/30 transition-all duration-500"
            >
              {/* Hover Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              ></div>

              <div className="relative p-4 md:p-6 flex items-start gap-3 md:gap-5">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-[#C6A43F]/20 to-[#C6A43F]/5 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-5 h-5 md:w-7 md:h-7 text-[#C6A43F]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-xl font-medium mb-1 md:mb-2 text-white group-hover:text-[#C6A43F] transition-colors">
                    {item.title}
                  </h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.title === "Follow Us" ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-[#C6A43F] transition-colors block whitespace-pre-line mb-1 md:mb-2 font-light text-xs md:text-base break-words"
                    >
                      {item.detail}
                    </a>
                  ) : (
                    <p className="text-white/60 whitespace-pre-line mb-1 md:mb-2 font-light text-xs md:text-base">
                      {item.detail}
                    </p>
                  )}

                  {/* Action Button - Mobile Optimized */}
                  {item.action && (
                    <motion.a
                      href={item.link || "#"}
                      target={
                        item.title === "Follow Us" ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-[#C6A43F] hover:text-[#D4B55A] transition-colors mt-1 md:mt-2 group/link"
                    >
                      <span className="hidden xs:inline">{item.action}</span>
                      <span className="xs:hidden">
                        {item.action === "Get Directions" ? "Directions" : 
                         item.action === "Call Now" ? "Call" : 
                         item.action === "Follow on Instagram" ? "Follow" : item.action}
                      </span>
                      <svg
                        className="w-3 h-3 md:w-4 md:h-4 group-hover/link:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-6 md:mt-10 p-4 md:p-6 bg-gradient-to-r from-[#25D366]/10 to-transparent rounded-xl md:rounded-2xl border border-[#25D366]/20"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
              </div>
              <div>
                <p className="text-white/70 text-xs md:text-sm">Quick Response</p>
                <p className="text-white text-sm md:text-base font-medium">
                  Chat with us on WhatsApp
                </p>
              </div>
            </div>
            <motion.a
              href="https://wa.me/212764999811"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-4 md:px-6 py-2.5 md:py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-[#20BA5A] transition-all duration-300 shadow-lg shadow-[#25D366]/20 flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <span className="hidden xs:inline">Start Chat</span>
              <span className="xs:hidden">WhatsApp</span>
              <svg
                className="w-3 h-3 md:w-4 md:h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Map Column - Mobile Optimized */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mt-6 lg:mt-0"
      >
        {/* Map Card */}
        <div className="relative rounded-xl md:rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl group">
          {/* Map Container */}
          <div className="h-[300px] md:h-[400px] lg:h-[550px] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13250.473427789012!2d-6.580000!3d34.250000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDE1JzAwLjAiTiA2wrAzNCc0OC4wIlc!5e0!3m2!1sen!2sma!4v1700000000000!5m2!1sen!2sma"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Salon Location"
            ></iframe>
          </div>

          {/* Map Overlay Gradient */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          {/* Map Border Effect */}
          <div className="absolute inset-0 pointer-events-none border-2 border-[#C6A43F] rounded-xl md:rounded-2xl lg:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          {/* Location Badge - Mobile Optimized */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-3 md:bottom-4 lg:bottom-6 left-3 md:left-4 lg:left-6 right-3 md:right-4 lg:right-6 bg-black/80 backdrop-blur-md rounded-lg md:rounded-xl p-3 md:p-4 border border-white/10"
          >
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 xs:gap-4">
              <div className="flex items-center gap-2 md:gap-3 w-full xs:w-auto">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-[#C6A43F]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#C6A43F]" />
                </div>
                <div className="min-w-0">
                  <p className="text-white/60 text-xs">Our Location</p>
                  <p className="text-white text-xs md:text-sm font-medium truncate">
                    Kenitra Centre Ville
                  </p>
                </div>
              </div>
              <motion.a
                href="https://maps.google.com/?q=Kenitra+Centre+Ville+Morocco"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full xs:w-auto px-3 md:px-4 py-1.5 md:py-2 bg-[#C6A43F] text-[#0A0A0A] rounded-lg text-xs md:text-sm font-medium hover:bg-[#D4B55A] transition-colors text-center"
              >
                <span className="hidden xs:inline">Get Directions</span>
                <span className="xs:hidden">Directions</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 w-16 h-16 md:w-24 md:h-24 bg-[#C6A43F]/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4 w-20 h-20 md:w-32 md:h-32 bg-[#C6A43F]/5 rounded-full blur-2xl pointer-events-none"></div>
      </motion.div>
    </div>
  </div>
</section>

      {/* Footer - Enhanced */}
      <footer className="bg-[#0A0A0A] text-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#C6A43F] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C6A43F] rounded-full blur-3xl"></div>
        </div>

        {/* Gold Top Border */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C6A43F] to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#C6A43F] to-[#D4B55A] rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-[#0A0A0A]" />
                </div>
                <div>
                  <h3 className="text-2xl font-light tracking-tight">
                    Sola Beauty{" "}
                    <span className="text-[#C6A43F] font-medium">Prestige</span>
                  </h3>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                Redefining beauty standards through exceptional craftsmanship
                and premium service.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="text-center md:text-left">
              <h4 className="text-white font-medium mb-4 tracking-wide">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  { name: "Home", href: "#" },
                  { name: "About Us", href: "#about" },
                  { name: "Our Services", href: "#services" },
                  { name: "Gallery", href: "#gallery" },
                ].map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        const element = document.querySelector(link.href);
                        if (element)
                          element.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-white/40 hover:text-[#C6A43F] transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="text-center md:text-left">
              <h4 className="text-white font-medium mb-4 tracking-wide">
                Popular Services
              </h4>
              <ul className="space-y-2">
                {[
                  "Hair Styling",
                  "Balayage & Coloring",
                  "Facial Treatments",
                  "Laser Hair Removal",
                ].map((service, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        const element = document.querySelector("#services");
                        if (element)
                          element.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-white/40 hover:text-[#C6A43F] transition-colors duration-300 text-sm"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Hours Column */}
            <div className="text-center md:text-left">
              <h4 className="text-white font-medium mb-4 tracking-wide">
                Visit Us
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-center md:justify-start gap-3 text-white/40 text-sm">
                  <MapPin className="w-4 h-4 text-[#C6A43F]" />
                  <span>Kenitra Centre Ville, Morocco</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3 text-white/40 text-sm">
                  <Phone className="w-4 h-4 text-[#C6A43F]" />
                  <a
                    href="tel:0764999811"
                    className="hover:text-[#C6A43F] transition-colors"
                  >
                    07 64 99 98 11
                  </a>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3 text-white/40 text-sm">
                  <Clock className="w-4 h-4 text-[#C6A43F]" />
                  <div>
                    <div>Mon - Sat: 9:00 AM - 8:00 PM</div>
                    <div>Sunday: By Appointment</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="mb-12 pt-8 border-t border-white/10">
            <div className="max-w-2xl mx-auto text-center">
              <h4 className="text-white font-medium mb-2 tracking-wide">
                Stay Updated
              </h4>
              <p className="text-white/40 text-sm mb-4">
                Subscribe to receive exclusive offers and beauty tips
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const email = (
                    e.currentTarget.elements.namedItem(
                      "email",
                    ) as HTMLInputElement
                  ).value;
                  if (email) {
                    // Handle newsletter subscription
                    console.log("Newsletter signup:", email);
                    alert("Thank you for subscribing!");
                    e.currentTarget.reset();
                  }
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  required
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#C6A43F] focus:outline-none transition-all duration-300 text-white placeholder:text-white/30"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="px-6 py-3 bg-[#C6A43F] text-[#0A0A0A] rounded-xl font-medium hover:bg-[#D4B55A] transition-all duration-300 shadow-lg"
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </div>

          {/* Social & Copyright */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Social Links */}
              <div className="flex gap-4 order-2 md:order-1">
                {[
                  {
                    icon: Instagram,
                    href: "https://instagram.com/solabeautyprestige",
                    label: "Instagram",
                  },
                  {
                    icon: Phone,
                    href: "https://wa.me/212764999811",
                    label: "WhatsApp",
                  },
                  {
                    icon: (props: any) => (
                      <svg {...props} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z" />
                      </svg>
                    ),
                    href: "https://facebook.com/solabeautyprestige",
                    label: "Facebook",
                  },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.1 }}
                    className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#C6A43F] transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 text-white/60 group-hover:text-[#0A0A0A] group-hover:scale-110 transition-all duration-300" />
                  </motion.a>
                ))}
              </div>

              {/* Copyright */}
              <div className="text-center order-1 md:order-2">
                <p className="text-white/30 text-sm">
                  © {new Date().getFullYear()} Sola Beauty Prestige. All rights
                  reserved.
                </p>
                <p className="text-white/20 text-xs mt-1">
                  Crafted with precision and passion
                </p>
              </div>

              {/* Back to Top Button */}
              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="order-3 flex items-center gap-2 text-white/40 hover:text-[#C6A43F] transition-colors duration-300 text-sm group"
              >
                <span>Back to Top</span>
                <svg
                  className="w-4 h-4 group-hover:-translate-y-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Booking Button */}
      <StickyBookingButton onClick={() => setShowBooking(true)} />

      {/* Back to Top Button */}
      {scrolled && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 w-12 h-12 bg-[#C6A43F] rounded-full shadow-2xl flex items-center justify-center hover:bg-[#D4B55A] transition-all duration-300 group lg:bottom-8"
        >
          <ArrowUp className="w-5 h-5 text-black group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}

      {/* Booking Modal - Enhanced */}
      {showBooking && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setShowBooking(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-4xl text-[#1A1A1A] font-light tracking-tight">
                  Book Your Moment
                </h3>
                <p className="text-[#4A4A4A] font-light mt-1">
                  Fill in your details to secure your appointment
                </p>
              </div>
              <button
                onClick={() => setShowBooking(false)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors group"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6 group-hover:rotate-90 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <BookingForm onSuccess={() => setShowBooking(false)} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
