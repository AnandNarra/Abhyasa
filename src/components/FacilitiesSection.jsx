import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, BookMarked, FlaskConical, Trophy, Users, Bus, CheckCircle } from 'lucide-react';

const facilitiesData = [
  {
    title: 'Digital Classrooms',
    icon: <Laptop size={32} />,
    description: 'Equipped with smart boards and high-speed internet for interactive learning experiences.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Modern Library',
    icon: <BookMarked size={32} />,
    description: 'A vast collection of academic and recreational books to foster a reading culture among students.',
    color: 'text-red-500',
    bgColor: 'bg-red-50',
  },
  {
    title: 'Science Labs',
    icon: <FlaskConical size={32} />,
    description: 'State-of-the-art laboratories for physics, chemistry, and biology to encourage experimental learning.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
  },
  {
    title: 'Sports & Athletics',
    icon: <Trophy size={32} />,
    description: 'Dedicated sports facilities and trained coaches to promote physical fitness and teamwork.',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
  },
  {
    title: 'Experienced Faculty',
    icon: <Users size={32} />,
    description: 'Highly qualified and dedicated teachers who focus on individual student progress and mentorship.',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
  },
  {
    title: 'Safe Bus Transport',
    icon: <Bus size={32} />,
    description: 'Reliable and safe transportation service covering major areas in and around Kamareddy.',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
];

const FacilitiesSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 space-y-8 lg:space-y-0 lg:space-x-12 px-4">
          <div className="max-w-2xl text-center lg:text-left">
            <h4 className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Our Facilities</h4>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 leading-tight">World-Class Infrastructure <span className="text-white bg-primary px-4 py-1 rounded-lg">For Local Success</span></h2>
            <p className="text-lg text-slate-500">
               We believe that the right environment plays a crucial role in a student's learning journey. 
               Our school is equipped with modern facilities that support academic, creative, and physical development.
            </p>
          </div>
          <div className="flex items-center space-x-6 p-10 bg-slate-50 rounded-[3rem] border border-blue-100 shadow-premium group transition-all duration-300 hover:scale-105">
            <div className="p-4 bg-primary text-white rounded-full scale-110">
              <CheckCircle size={40} />
            </div>
            <div>
               <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors">Safety First</h3>
               <p className="text-slate-500 max-w-xs leading-snug">Full CCTV surveillance and a secure gated campus to ensure students are always protected.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {facilitiesData.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-10 rounded-[2.5rem] border border-transparent hover:border-blue-100 bg-white shadow-soft transition-all duration-500 group overflow-hidden relative`}
            >
              {/* Decorative Circle */}
              <div className={`absolute -right-4 -top-4 w-24 h-24 ${facility.bgColor} rounded-full opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-700 blur-xl`} />
              
              <div className={`${facility.bgColor} ${facility.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 bg-opacity-80`}>
                {facility.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{facility.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
