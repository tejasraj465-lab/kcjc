import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Home } from 'lucide-react';
import { CAMPUS_FACILITIES } from '../data/kcjcData';

export const CampusHostelExperience: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Academics' | 'Hostel' | 'Dining'>('All');

  const filteredFacilities = activeCategory === 'All'
    ? CAMPUS_FACILITIES
    : CAMPUS_FACILITIES.filter((f) => f.category === activeCategory);

  return (
    <section id="facilities" className="py-16 sm:py-20 bg-[#0B1F4D] text-white relative border-b border-[#1C3B7A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3">
            <Home className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Campus Facilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic Infrastructure & Campus Facilities
          </h2>
          <p className="text-[#EAF3FF] text-sm sm:text-base mt-2">
            Providing spacious classrooms, equipped science & computer laboratories, separate hostels, and dining amenities.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 p-1.5 rounded-xl border border-white/10 flex flex-wrap justify-center gap-2">
            {(['All', 'Academics', 'Hostel', 'Dining'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#F4B400] text-[#0B1F4D] shadow'
                    : 'text-[#EAF3FF] hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Facility Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFacilities.map((facility) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 border border-white/10 hover:border-[#F4B400]/40 rounded-2xl overflow-hidden shadow-xl flex flex-col sm:flex-row group"
            >
              <div className="sm:w-1/2 h-52 sm:h-auto overflow-hidden relative">
                <img
                  src={facility.imageUrl}
                  alt={`${facility.title} - KCJC Nellore Campus`}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=600&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 bg-[#F4B400] text-[#0B1F4D] text-[10px] font-black px-2.5 py-1 rounded uppercase">
                  {facility.category}
                </span>
              </div>

              <div className="sm:w-1/2 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-xs text-[#EAF3FF] leading-relaxed mb-4">
                    {facility.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-white/10">
                  {facility.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#EAF3FF]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
