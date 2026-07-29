import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Building,
  Phone,
  UserCheck,
  CheckCircle2,
  Navigation,
  ShieldCheck,
  Home,
  GraduationCap
} from 'lucide-react';
import { CAMPUS_BRANCHES } from '../data/kcjcData';

interface CampusBranchesProps {
  onOpenAdmissionModal: () => void;
}

export const CampusBranches: React.FC<CampusBranchesProps> = ({ onOpenAdmissionModal }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filterOptions = [
    { id: 'All', label: 'All Branches & Campuses' },
    { id: 'Nellore', label: 'Nellore City' },
    { id: 'District', label: 'Sub Branches (Gudur, Kavali, Atmakur)' },
    { id: 'Girls', label: 'Girls Campus' },
  ];

  const filteredBranches = CAMPUS_BRANCHES.filter((branch) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Nellore') return branch.city === 'Nellore';
    if (activeFilter === 'District') return branch.city !== 'Nellore';
    if (activeFilter === 'Girls') return branch.type === 'Girls Special Campus' || branch.hostelType === 'Girls Only';
    return true;
  });

  return (
    <section id="branches" className="py-16 sm:py-20 bg-[#0B1F4D] text-white border-b border-[#1C3B7A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3">
            <Building className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Campus Network & Sub Branches</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Krishna Chaitanya Campuses & Sub Branches
          </h2>
          <p className="text-[#EAF3FF] text-sm sm:text-base mt-2">
            Providing accessible, high-quality Intermediate education across Nellore City, Vedayapalem, Gudur, Kavali, and Atmakur.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveFilter(opt.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeFilter === opt.id
                  ? 'bg-[#F4B400] text-[#0B1F4D] shadow-md'
                  : 'bg-white/10 text-[#EAF3FF] hover:bg-white/15 hover:text-white border border-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBranches.map((branch) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 border border-white/10 hover:border-[#F4B400]/50 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group transition-all"
            >
              <div>
                {/* Branch Image Banner */}
                <div className="relative h-48 overflow-hidden bg-[#102A5C]">
                  <img
                    src={branch.imageUrl}
                    alt={`${branch.name} - ${branch.city}`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D] via-[#0B1F4D]/30 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider ${
                      branch.type === 'Main Campus'
                        ? 'bg-[#F4B400] text-[#0B1F4D]'
                        : branch.type === 'Girls Special Campus'
                        ? 'bg-[#D76C9A] text-white'
                        : 'bg-[#7FB7E8] text-[#0B1F4D]'
                    }`}>
                      {branch.type}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[11px] font-bold text-[#F4B400] uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{branch.city}, {branch.district}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-white leading-tight">
                      {branch.name}
                    </h3>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-5 space-y-4">
                  {/* Address */}
                  <div className="text-xs text-[#EAF3FF] space-y-1">
                    <div className="font-semibold text-[#C9D8F0] text-[11px]">Address:</div>
                    <p className="leading-relaxed">{branch.address}</p>
                    <div className="text-[11px] text-[#F4B400] font-medium">
                      Landmark: {branch.landmark}
                    </div>
                  </div>

                  {/* Offered Streams */}
                  <div className="pt-2 border-t border-white/10">
                    <div className="text-[11px] font-semibold text-[#C9D8F0] mb-1.5 flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-[#F4B400]" />
                      <span>Streams Offered:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {branch.offeredStreams.map((s) => (
                        <span key={s} className="bg-white/10 text-[#F4B400] border border-white/10 text-[10px] font-bold px-2 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hostel Details */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#C9D8F0] text-[11px] flex items-center gap-1">
                      <Home className="w-3.5 h-3.5 text-[#F4B400]" />
                      <span>Hostel Facility:</span>
                    </span>
                    <span className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                      branch.hasHostel
                        ? 'bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/25'
                        : 'bg-white/10 text-[#C9D8F0] border border-white/10'
                    }`}>
                      {branch.hasHostel ? branch.hostelType : 'Day Scholar Only'}
                    </span>
                  </div>

                  {/* Contact Person */}
                  <div className="p-3 bg-white/10 rounded-xl border border-white/10 space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 text-[#EAF3FF]">
                        <UserCheck className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                        <span className="font-medium text-[#EAF3FF]">{branch.contactPerson}</span>
                    </div>
                      <div className="flex items-center gap-1.5 text-[#F4B400] font-bold pt-0.5">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <a href={`tel:${branch.phone}`} className="hover:underline">
                        {branch.phone}
                      </a>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1 pt-1">
                    {branch.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-[#EAF3FF]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F4B400] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-white/10 border-t border-white/10 flex items-center gap-2">
                <a
                  href={branch.googleMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 hover:bg-white/15 text-[#F4B400] rounded-lg border border-white/10 transition-colors"
                  title="View on Map"
                >
                  <Navigation className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenAdmissionModal}
                  className="flex-1 py-2 px-3 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] font-extrabold text-xs rounded-lg uppercase tracking-wider hover:brightness-105 transition-all text-center"
                >
                  Enquire for {branch.city}
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
