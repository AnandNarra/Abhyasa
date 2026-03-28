import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden bg-slate-50">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-2/5 h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100/80 rounded-full border border-blue-200 mb-8 animate-bounce">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-sm font-semibold text-blue-800 uppercase tracking-widest">Admissions Open 2024-25</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
              Welcome to <span className="text-primary">ABHYASA</span> High School
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Empowering students with <span className="font-bold text-slate-800">IIT-Pre Foundation</span>,
              <span className="font-bold text-slate-800"> Medical</span>, and
              <span className="font-bold text-slate-800"> Olympiad</span> programs to build bright and successful futures.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="/admissions" className="btn-primary flex items-center group w-full sm:w-auto justify-center">
                Admissions Open
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/about" className="text-slate-800 font-bold hover:text-primary transition-colors flex items-center group">
                Learn More
                <span className="ml-2 h-0.5 w-6 bg-slate-300 group-hover:bg-primary group-hover:w-10 transition-all" />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-10 border-t border-slate-200">
              <div>
                <h4 className="text-3xl font-extrabold text-primary mb-1">20+</h4>
                <p className="text-sm text-slate-500 font-medium">Experienced Faculty</p>
              </div>
              <div>
                <h4 className="text-3xl font-extrabold text-secondary mb-1">100%</h4>
                <p className="text-sm text-slate-500 font-medium">Result Track Record</p>
              </div>
              <div className="hidden sm:block">
                <h4 className="text-3xl font-extrabold text-accent mb-1">Modern</h4>
                <p className="text-sm text-slate-500 font-medium">Infrastructure</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/schoolPhoto.png"
                alt="School life"
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>



            {/* Decorative Dots */}
            <div className="absolute -top-12 -right-12 grid grid-cols-6 gap-2 opacity-20">
              {[...Array(36)].map((_, i) => (
                <div key={i} className="w-2 h-2 bg-blue-600 rounded-full" />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
