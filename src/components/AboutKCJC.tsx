import React from 'react';
import { motion } from 'motion/react';
import { Building2, Award, BookOpen, CheckCircle, MapPin, Calendar, ShieldCheck, Users } from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';

export const AboutKCJC: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white text-[#333333] border-b border-[#D7E3F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-[#EAF3FF] border border-[#9DB8DF] rounded-full px-3.5 py-1 text-xs font-bold text-[#0B1F4D] uppercase tracking-widest mb-3">
            <Building2 className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>About Krishna Chaitanya</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
            An Established Institution for Intermediate Education in Nellore
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#555555] leading-relaxed">
            {COLLEGE_INFO.aboutOverview}
          </p>
        </div>

        {/* 2-Column Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left: Overview details */}
          <div className="space-y-6">
            <div className="bg-[#EAF3FF] border border-[#D7E3F4] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="text-xl font-bold text-[#0B1F4D] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#F4B400]" />
                <span>Official Recognition & Affiliation</span>
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                Krishna Chaitanya Junior College is officially recognized and affiliated with the <strong>Board of Intermediate Education, Andhra Pradesh (BIEAP)</strong> under College Code <strong>{COLLEGE_INFO.collegeCode}</strong>.
              </p>
              <div className="pt-2 border-t border-[#D7E3F4] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#4A4A4A]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#F4B400] shrink-0" />
                  <span>Established in <strong>{COLLEGE_INFO.established}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F4B400] shrink-0" />
                  <span>Located at <strong>Trunk Road, Nellore</strong></span>
                </div>
              </div>
            </div>

            {/* Key Pillars / Commitments */}
            <div className="space-y-3">
              <h4 className="text-base font-bold text-[#0B1F4D]">Institutional Commitments:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COLLEGE_INFO.keyHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-2.5 p-3 bg-white rounded-xl border border-[#D7E3F4] text-xs font-medium text-[#333333]">
                    <CheckCircle className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Institutional Image & Fact Cards */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#D7E3F4] shadow-md">
              <img
                src="https://ik.imagekit.io/tejasraju/IMG_20260727_191203.jpg.jpeg"
                alt="Krishna Chaitanya Junior College Campus Building in Nellore"
                className="w-full h-72 sm:h-80 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D]/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-xs font-semibold text-[#F4B400] uppercase tracking-wider block">Campus Infrastructure</span>
                  <span className="text-lg font-bold">Krishna Chaitanya Junior College, Trunk Road, Nellore</span>
                </div>
              </div>
            </div>

            {/* Fact Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#EAF3FF] border border-[#D7E3F4] rounded-xl text-center">
                <span className="block text-2xl font-extrabold text-[#0B1F4D]">18+ Years</span>
                <span className="text-xs font-semibold text-[#4A4A4A]">Academic Service in Nellore</span>
              </div>
              <div className="p-4 bg-white border border-[#D7E3F4] rounded-xl text-center">
                <span className="block text-2xl font-extrabold text-[#0B1F4D]">MPC • BiPC • MEC • CEC</span>
                <span className="text-xs font-semibold text-[#4A4A4A]">AP Intermediate Streams</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
