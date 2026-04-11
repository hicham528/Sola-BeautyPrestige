import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

interface GalleryImage {
  url: string;
  alt: string;
  category?: string;
  title?: string;
}

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  const categories = ["all", "hair", "skincare", "salon"];

  const images: GalleryImage[] = [
    {
      url: "https://images.unsplash.com/photo-1560869713-bf165a9cfac1?w=800",
      alt: "Hair styling",
      category: "hair",
      title: "Expert Hair Styling"
    },
    {
      url: "https://images.unsplash.com/photo-1633681138600-295fcd688876?w=800",
      alt: "Salon interior",
      category: "salon",
      title: "Luxurious Ambiance"
    },
    {
      url: "https://images.unsplash.com/photo-1672788725446-c303ec2b318e?w=800",
      alt: "Hair treatment",
      category: "hair",
      title: "Deep Conditioning"
    },
    {
      url: "https://images.unsplash.com/photo-1684014286330-ddbeb4a40c92?w=800",
      alt: "Facial treatment",
      category: "skincare",
      title: "Luxury Facial"
    },
    {
      url: "https://images.unsplash.com/photo-1633681122703-3ce20f1e978d?w=800",
      alt: "Salon workspace",
      category: "salon",
      title: "Professional Workspace"
    },
    {
      url: "https://images.unsplash.com/photo-1707720531504-ce087725861a?w=800",
      alt: "Professional stylist",
      category: "hair",
      title: "Expert Stylists"
    },
    {
      url: "https://images.unsplash.com/photo-1673465766620-1f336d434bff?w=800",
      alt: "Hair blow dry",
      category: "hair",
      title: "Blowout Perfection"
    },
    {
      url: "https://images.unsplash.com/photo-1516815989420-9cb5ef0fce78?w=800",
      alt: "Spa treatment",
      category: "skincare",
      title: "Spa Experience"
    },
    {
      url: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800",
      alt: "Makeup application",
      category: "skincare",
      title: "Makeup Artistry"
    }
  ];

  const filteredImages = filter === "all" 
    ? images 
    : images.filter(img => img.category === filter);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    setSelectedImage((prev) => 
      prev !== null ? (prev + 1) % filteredImages.length : null
    );
  };

  const prevImage = () => {
    setSelectedImage((prev) => 
      prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null
    );
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage !== null) {
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
        if (e.key === "Escape") closeLightbox();
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-32 bg-gradient-to-b from-white to-[#F9F6F0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#C6A43F] text-sm uppercase tracking-wider font-semibold mb-4 block">
            Our Portfolio
          </span>
          <h2 className="text-6xl lg:text-7xl mb-6 text-[#1A1A1A] font-light tracking-tight">
            Visual <span className="text-[#C6A43F] font-medium">Inspiration</span>
          </h2>
          <p className="text-xl text-[#4A4A4A] font-light max-w-2xl mx-auto">
            A glimpse into our world of beauty and elegance
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-3 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full capitalize transition-all duration-300 text-sm font-medium tracking-wide ${
                filter === cat
                  ? "bg-[#C6A43F] text-[#1A1A1A] shadow-lg shadow-[#C6A43F]/20"
                  : "bg-white text-[#4A4A4A] hover:bg-[#F9F6F0] hover:text-[#1A1A1A] border border-gray-200"
              }`}
            >
              {cat === "all" ? "All Works" : cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-12 h-12 border-4 border-[#C6A43F]/20 border-t-[#C6A43F] rounded-full animate-spin"></div>
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-[#C6A43F]" />
            </div>
          </div>
        )}

        {/* Masonry Gallery Grid */}
        {!isLoading && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="break-inside-avoid cursor-pointer group relative"
                onClick={() => openLightbox(index)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-white text-xl font-light mb-1">{image.title}</h3>
                        <p className="text-[#C6A43F] text-sm capitalize">{image.category}</p>
                      </div>
                    </div>

                    {/* Zoom Icon */}
                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>

                    {/* Gold Border on Hover */}
                    <div className="absolute inset-0 border-2 border-[#C6A43F] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-[#4A4A4A] text-lg">No images found in this category.</p>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-6 z-10 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-white group-hover:-translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-6 z-10 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Image Counter */}
            <div className="absolute top-6 left-6 z-10 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-white text-sm font-medium">
                {selectedImage + 1} / {filteredImages.length}
              </span>
            </div>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-7xl max-h-[90vh] mx-4 cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[selectedImage].url}
                alt={filteredImages[selectedImage].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              />
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl">
                <h3 className="text-white text-2xl font-light mb-1">
                  {filteredImages[selectedImage].title}
                </h3>
                <p className="text-[#C6A43F] capitalize">
                  {filteredImages[selectedImage].category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}