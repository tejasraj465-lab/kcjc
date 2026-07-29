import React, { useState } from 'react';
import { Award, CheckCircle2, Phone, Mail, FileText, Send } from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';

interface AdmissionsSectionProps {
  onOpenAdmissionModal: () => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ onOpenAdmissionModal }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    stream: 'MPC',
    year: '1st Year Intermediate (Class 11)'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section id="admissions" className="py-16 sm:py-20 bg-white text-[#333333] border-b border-[#D7E3F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#EAF3FF] border border-[#9DB8DF] rounded-full px-3.5 py-1 text-xs font-bold text-[#0B1F4D] uppercase tracking-widest mb-3">
            <Award className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Admissions 2026-2027</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
            Admission Guidance & Application
          </h2>
          <p className="text-[#555555] text-sm sm:text-base mt-2">
            Admissions open for Class 11 (1st Year Intermediate) and Class 12 (2nd Year Intermediate) for MPC, BiPC, MEC, and CEC streams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left: Admissions Information & Procedure */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#EAF3FF] border border-[#D7E3F4] rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#0B1F4D]">Admission Process Overview</h3>
              <ol className="space-y-3 text-xs sm:text-sm text-[#4A4A4A] list-decimal list-inside">
                <li><strong className="text-[#0B1F4D]">Enquiry Submission:</strong> Fill out the form or visit our campus at Trunk Road, Nellore.</li>
                <li><strong className="text-[#0B1F4D]">Academic Interaction:</strong> Meet our academic counselors to understand stream options (MPC, BiPC, MEC, CEC).</li>
                <li><strong className="text-[#0B1F4D]">Document Submission:</strong> Submit 10th Class marks memo copy, transfer certificate, and passport photos.</li>
                <li><strong className="text-[#0B1F4D]">Seat Confirmation:</strong> Complete registration formalities for Day Scholar or Residential Hostel.</li>
              </ol>
            </div>

            <div className="bg-white border border-[#D7E3F4] rounded-2xl p-6 space-y-3 shadow-sm">
              <h4 className="text-sm font-bold text-[#0B1F4D] uppercase tracking-wide">Required Documents for Admission</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#333333] font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" />
                  <span>10th Class SSC Marks Memo</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" />
                  <span>Transfer Certificate (TC)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" />
                  <span>Study / Conduct Certificate</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" />
                  <span>Aadhaar Card Copy & Photos</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#D7E3F4] text-xs text-[#333333] space-y-1 shadow-sm">
              <div className="font-bold text-[#0B1F4D]">Admission Office Helpline:</div>
              <div className="flex items-center gap-3 pt-1">
                <a href={`tel:${COLLEGE_INFO.admissionHelpline}`} className="text-[#0B1F4D] font-bold hover:underline flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{COLLEGE_INFO.admissionHelpline}</span>
                </a>
                <span>•</span>
                <a href={`mailto:${COLLEGE_INFO.email}`} className="text-[#0B1F4D] font-bold hover:underline flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{COLLEGE_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Quick Online Admission Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#0B1F4D] text-white rounded-2xl p-6 sm:p-8 border border-[#1C3B7A] shadow-xl">
              <h3 className="text-xl font-bold text-white mb-1">
                Online Admission Enquiry Form
              </h3>
              <p className="text-xs text-[#C9D8F0] mb-6">
                Please fill in your details and our admission officer will call you back promptly.
              </p>

              {submitted ? (
                <div className="p-6 bg-white/10 border border-[#F4B400]/30 rounded-xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#F4B400] mx-auto" />
                  <h4 className="text-lg font-bold text-white">Enquiry Received Successfully!</h4>
                  <p className="text-xs text-[#EAF3FF]">
                    Thank you, {formData.parentName || formData.studentName}. Our admission officer from Trunk Road Campus will call you shortly on {formData.phone}.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-bold text-[#F4B400] hover:underline"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A4A] mb-1">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="Enter student full name"
                      className="w-full bg-[#102A5C] border border-[#1C3B7A] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#C9D8F0] focus:outline-none focus:border-[#F4B400]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A4A] mb-1">
                      Parent / Guardian Name
                    </label>
                    <input
                      type="text"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="Enter parent name"
                      className="w-full bg-[#102A5C] border border-[#1C3B7A] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#C9D8F0] focus:outline-none focus:border-[#F4B400]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A4A] mb-1">
                      Contact Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter 10-digit mobile number"
                      className="w-full bg-[#102A5C] border border-[#1C3B7A] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#C9D8F0] focus:outline-none focus:border-[#F4B400]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A4A4A] mb-1">
                        Select Stream
                      </label>
                      <select
                        value={formData.stream}
                        onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                        className="w-full bg-[#102A5C] border border-[#1C3B7A] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#F4B400]"
                      >
                        <option value="MPC">MPC (Maths, Physics, Chem)</option>
                        <option value="BiPC">BiPC (Biology, Physics, Chem)</option>
                        <option value="MEC">MEC (Maths, Econ, Commerce)</option>
                        <option value="CEC">CEC (Civics, Econ, Commerce)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4A4A4A] mb-1">
                        Academic Year
                      </label>
                      <select
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full bg-[#102A5C] border border-[#1C3B7A] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#F4B400]"
                      >
                        <option value="1st Year Intermediate (Class 11)">1st Year Intermediate (Class 11)</option>
                        <option value="2nd Year Intermediate (Class 12)">2nd Year Intermediate (Class 12)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#0B1F4D]" />
                    <span>Submit Admission Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
