import React from 'react';
import { MapPin, Phone, Mail, Clock, Building, Navigation, Instagram } from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-[#0B1F4D] text-white border-b border-[#1C3B7A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3">
            <MapPin className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Contact & Location</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Visit Campus or Get in Touch
          </h2>
          <p className="text-[#EAF3FF] text-sm sm:text-base mt-2">
            Located conveniently on Trunk Road, Nellore. We welcome parents and students during visiting hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-white/10 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-3">
                Krishna Chaitanya Junior College
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#EAF3FF]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Campus Address</div>
                    <div className="text-[#EAF3FF] mt-0.5">{COLLEGE_INFO.campusAddress}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">BIEAP Recognition</div>
                    <div className="text-[#EAF3FF] mt-0.5">College Code: {COLLEGE_INFO.collegeCode}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Admission & Helpline Phone</div>
                    <div className="mt-0.5 space-x-2">
                      <a href={`tel:${COLLEGE_INFO.admissionHelpline}`} className="text-[#F4B400] font-bold hover:underline">
                        {COLLEGE_INFO.admissionHelpline}
                      </a>
                      <span>/</span>
                      <a href={`tel:${COLLEGE_INFO.helplinePhone}`} className="text-[#F4B400] font-bold hover:underline">
                        {COLLEGE_INFO.helplinePhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Email Address</div>
                    <a href={`mailto:${COLLEGE_INFO.email}`} className="text-[#F4B400] font-bold hover:underline block mt-0.5">
                      {COLLEGE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Official Instagram Handle</div>
                    <a
                      href={COLLEGE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F4B400] font-bold hover:underline block mt-0.5"
                    >
                      {COLLEGE_INFO.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Campus Office Hours</div>
                    <div className="text-[#EAF3FF] mt-0.5">{COLLEGE_INFO.visitingHours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <a
                href="https://maps.google.com/?q=Trunk+Road+Nellore+Andhra+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-white/10 hover:bg-white/15 text-[#F4B400] border border-white/10 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                  <Navigation className="w-4 h-4 text-[#F4B400]" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Interactive Campus Map Container */}
          <div className="lg:col-span-7 bg-white/10 border border-white/10 rounded-2xl overflow-hidden min-h-[350px] relative flex flex-col">
            <div className="p-4 bg-white/10 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F4B400]" />
                <span>Nellore City Campus Location</span>
              </span>
              <span className="text-[11px] text-[#F4B400] font-semibold bg-[#F4B400]/15 px-2 py-0.5 rounded border border-[#F4B400]/25">
                Trunk Road, Opp. Town Hall
              </span>
            </div>

            <div className="flex-1 w-full bg-[#EAF3FF] relative">
              {/* Embed google map iframe for Trunk Road Nellore */}
              <iframe
                title="Krishna Chaitanya Junior College Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.023805904838!2d79.9825!3d14.4426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4cf2a259999999%3A0x1!2sTrunk%20Rd%2C%20Nellore%2C%20Andhra%20Pradesh%20524001!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                className="w-full h-full min-h-[300px] border-0 filter grayscale opacity-90 hover:grayscale-0 transition-all duration-300"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
