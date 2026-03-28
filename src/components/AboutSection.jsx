import React from 'react';
import { History, ShieldCheck, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-3 underline decoration-secondary decoration-2 underline-offset-8">About Abhyasa</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Empowering Local Brilliance</h2>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full mb-8" />
            <p className="max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed font-medium">
              Located in the heart of Kamareddy, <span className="text-primary font-bold">ABHYASA HIGH SCHOOL</span> is more than just a place of learning. 
              We are a community dedicated to building strong foundations and future leaders through specialized IIT and NEET pre-foundation programs.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 px-4">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card group hover:bg-slate-50"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To provide a nurturing environment where students are challenged to achieve their full potential and become lifelong learners.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card group hover:bg-slate-50"
          >
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-8 text-secondary group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-500">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To be the benchmark for academic excellence and holistic development, shaping independent and socially responsible citizens.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card group hover:bg-slate-50"
          >
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-8 text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500">
              <History size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our History</h3>
            <p className="text-slate-600 leading-relaxed">
              Dedicated to serving the NGOS Colony and greater Kamareddy area with decades of commitment to high-standard education.
            </p>
          </motion.div>

        </div>

        <div className="mt-16 flex flex-col items-center justify-center space-y-6 pt-10 border-t border-slate-100">
          <p className="text-2xl font-bold tracking-wide italic text-slate-400">"Nurturing Talent, Inspiring Innovation"</p>
          <a href="/about" className="btn-primary">Discover Our Full Story</a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
