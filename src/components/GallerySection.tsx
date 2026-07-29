import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Image, Maximize2, X } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/kcjcData';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_IMAGES[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Campus', 'Classrooms', 'Labs', 'Library', 'Hostels'];

  const filteredImages = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-[#0B1F4D] text-white border-b border-[#1C3B7A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3">
            <Image className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Campus Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore Krishna Chaitanya Campus
          </h2>
          <p className="text-[#EAF3FF] text-sm sm:text-base mt-2">
            A glimpse into our classrooms, science laboratories, library, and residential hostels in Nellore.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-[#F4B400] text-[#0B1F4D] shadow-md'
                  : 'bg-white/10 text-[#EAF3FF] hover:bg-white/15 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="group relative rounded-2xl overflow-hidden bg-white/10 border border-white/10 cursor-pointer aspect-[4/3] shadow-lg hover:border-[#F4B400]/50 transition-all duration-300"
            >
              <img
                src={img.imageUrl}
                alt={img.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D] via-[#0B1F4D]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                <div>
                    <span className="text-[10px] font-bold text-[#F4B400] uppercase tracking-wider block">
                    {img.category}
                  </span>
                  <h3 className="text-base font-bold text-white leading-tight">
                    {img.title}
                  </h3>
                </div>
                <div className="p-2 bg-white/10 rounded-lg text-[#F4B400] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Image Modal Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F4D]/90 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#D7E3F4] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative text-[#333333]"
          >
            <div className="relative aspect-[16/10] bg-[#EAF3FF]">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-[#0B1F4D]/80 text-white hover:bg-[#0B1F4D] transition-colors"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <span className="text-xs font-bold text-[#F4B400] uppercase tracking-widest">
                {selectedImage.category}
              </span>
              <h3 className="text-xl font-bold text-[#0B1F4D] mt-1">
                {selectedImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] mt-2">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
