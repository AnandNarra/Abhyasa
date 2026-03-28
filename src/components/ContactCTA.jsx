import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';

const ContactCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute inset-0 bg-primary opacity-90 z-0 shadow-2xl skew-y-3 lg:skew-y-1 transform scale-110" />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-700 to-blue-900 z-0 opacity-80" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10">
        <div className="flex flex-col lg:flex-row items-center justify-between text-white text-center lg:text-left gap-12 px-8">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="inline-flex px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-8 font-bold text-xs uppercase tracking-widest border border-white/30 animate-pulse">Join Our Pride</div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">Admissions Open For <br /> <span className="text-accent underline decoration-white pointer-events-none">Academic Year 2024-25</span></h2>
            <p className="text-xl md:text-2xl font-medium text-blue-100 max-w-2xl leading-relaxed">
               Secure your child's future today with our specialized foundation programs from Nursery to Class 10.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 flex flex-col sm:flex-row items-center gap-6"
          >
            <a href="/admissions" className="px-10 py-5 bg-white text-primary font-extrabold text-xl rounded-full hover:bg-accent hover:text-white transition-all transform hover:-translate-y-2 shadow-2xl flex items-center group">
              Apply Now
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
            </a>
            
            <a href="tel:+919494371456" className="flex items-center space-x-4 px-10 py-5 border-2 border-white text-white font-extrabold text-xl rounded-full hover:bg-white hover:text-primary transition-all group">
              <Phone size={28} className="group-hover:rotate-12 transition-transform" />
              <span>Contact Now</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
