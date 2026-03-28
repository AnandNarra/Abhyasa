import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, FileText, BadgeCent, HelpCircle, Phone, ArrowRight } from 'lucide-react';

const Admissions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Admission Header */}
      <section className="py-16 text-center px-4">
         <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Admissions <span className="text-primary italic">Open</span></h1>
         <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-medium">
            Join our ever-growing family and give your child the tools to build a magnificent future.
         </p>
         <div className="w-24 h-1 bg-accent mx-auto mt-8 rounded-full mb-8" />
         <div className="flex justify-center flex-wrap gap-4">
            <a href="/contact" className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-accent transition-all">Register Interest</a>
            <a href="#process" className="px-8 py-3 border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">Admission Process</a>
         </div>
      </section>

      {/* Admission Stats Layer */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-y border-slate-100">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center bg-slate-50 rounded-3xl p-8 border border-slate-200">
            <div className="space-y-2">
               <h4 className="text-3xl font-extrabold text-slate-800">2024-25</h4>
               <p className="text-slate-500 font-medium text-sm">Academic Cycle</p>
            </div>
            <div className="space-y-2">
               <h4 className="text-3xl font-extrabold text-slate-800">Age 3+</h4>
               <p className="text-slate-500 font-medium text-sm">Entry Age</p>
            </div>
            <div className="space-y-2">
               <h4 className="text-3xl font-extrabold text-slate-800">All Grades</h4>
               <p className="text-slate-500 font-medium text-sm">Nursery to 10</p>
            </div>
            <div className="space-y-2">
               <h4 className="text-3xl font-extrabold text-slate-800">English</h4>
               <p className="text-slate-500 font-medium text-sm">Medium</p>
            </div>
         </div>
      </section>

      {/* Admission Process Section */}
      <section id="process" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-12 px-4 text-center">Our Simple <span className="text-primary italic">Process</span></h2>
         
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
            {[
               { icon: <HelpCircle size={28} />, step: '1', title: 'Contact', desc: 'Call us or visit the campus for initial inquiry and registration.' },
               { icon: <ClipboardCheck size={28} />, step: '2', title: 'Counseling', desc: 'Interact with our coordinator to understand the programs.' },
               { icon: <FileText size={28} />, step: '3', title: 'Verification', desc: 'Submit required documents and complete verification.' },
               { icon: <ArrowRight size={28} />, step: '4', title: 'Completion', desc: 'Complete fee formalities and secure your seat.' }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-white border border-slate-200 rounded-3xl text-center">
                 <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                    {item.icon}
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">{item.step}. {item.title}</h3>
                 <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Important Info Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
           
           {/* Documents Required */}
           <div className="bg-white p-10 rounded-3xl border border-slate-200">
              <div className="flex items-center space-x-4 mb-8">
                 <div className="text-primary">
                    <FileText size={32} />
                 </div>
                 <h3 className="text-2xl font-extrabold text-slate-800">Documents Required</h3>
              </div>
              <ul className="space-y-4">
                 {[
                    'Recent Passport Size Photographs (4)',
                    'Original Birth Certificate & Copy',
                    'Aadhar Card Copy (Student & Parents)',
                    'Previous School Study Certificate / Bonafide',
                    'TC (Transfer Certificate) - For Class 2 upwards',
                    'Progress Report Card from previous school'
                 ].map((doc, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                       <div className="mt-1.5 h-2 w-2 rounded-full bg-slate-300 shrink-0" />
                       <span className="text-slate-600 font-medium">{doc}</span>
                    </li>
                 ))}
              </ul>
           </div>

           {/* Fee Structure / Info */}
           <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200">
              <div className="flex items-center space-x-4 mb-8">
                 <div className="text-primary">
                    <BadgeCent size={32} />
                 </div>
                 <h3 className="text-2xl font-extrabold text-slate-800">Fee Structure</h3>
              </div>
              <p className="text-slate-600 mb-8 leading-relaxed">
                 Our fee structure is transparent and value-focused, designed to provide high-quality education while staying accessible.
              </p>
              <div className="space-y-4 mb-8">
                  <div className="p-6 bg-white rounded-3xl border border-slate-200">
                     <h4 className="font-bold text-slate-800 mb-1">Flexible Payments</h4>
                     <p className="text-slate-500 text-sm">Annual fees can be paid in installments.</p>
                  </div>
                  <div className="p-6 bg-white rounded-3xl border border-slate-200">
                     <h4 className="font-bold text-slate-800 mb-1">Merit Scholarships</h4>
                     <p className="text-slate-500 text-sm">Special concessions for top-performing students and siblings.</p>
                  </div>
              </div>
              <a href="/contact" className="btn-primary w-full text-center py-3">Inquire Fee Structure</a>
           </div>

        </div>
      </section>

      {/* Enquiry Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center border-t border-slate-100 mt-8">
         <h2 className="text-3xl font-extrabold text-slate-800 mb-6">Got Questions? We are here to help</h2>
         <div className="flex justify-center gap-4">
             <a href="tel:+919494371456" className="px-8 py-3 bg-slate-100 text-slate-800 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center">
               <Phone size={20} className="mr-2" />
               +91-9494371456
             </a>
             <a href="/contact" className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition-all">
               Enquiry Now
             </a>
         </div>
      </section>

    </div>
  );
};

export default Admissions;
