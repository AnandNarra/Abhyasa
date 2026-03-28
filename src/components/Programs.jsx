import React from 'react';
import { motion } from 'framer-motion';
import { School, Activity, GraduationCap, Microscope, BookOpen, Star } from 'lucide-react';

const programsData = [
  {
    title: 'KREEDO',
    subHeader: 'Nursery to UKG',
    description: 'Transforming early childhood education through an innovative, activity-based learning approach that builds strong foundations.',
    icon: <Star />,
    color: 'bg-orange-500',
  },
  {
    title: 'Onelern',
    subHeader: 'Class 1 to 5',
    description: 'A digitized curriculum and integrated learning system that makes learning smarter and more engaging for elementary students.',
    icon: <BookOpen />,
    color: 'bg-emerald-500',
  },
  {
    title: 'IIT / NEET',
    subHeader: 'Competitive Edge',
    description: 'Rigorous coaching and preparation for India’s premium entrance exams from a young age to ensure future success.',
    icon: <GraduationCap />,
    color: 'bg-blue-600',
  },
  {
    title: 'Foundation',
    subHeader: 'Building Brilliance',
    description: 'Comprehensive foundation courses designed to strengthen core concepts in science and mathematics.',
    icon: <School />,
    color: 'bg-primary',
  },
  {
    title: 'Medical',
    subHeader: 'Future Healers',
    description: 'Dedicated focus on biological sciences and entrance-oriented preparation for aspiring medical professionals.',
    icon: <Microscope />,
    color: 'bg-secondary',
  },
  {
    title: 'Olympiads',
    subHeader: 'Global Standards',
    description: 'Training students for state, national, and international Olympiads to sharpen their analytical and problem-solving skills.',
    icon: <Activity />,
    color: 'bg-accent',
  },
];

const Programs = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">Our Specialized <span className="text-primary underline decoration-secondary decoration-4">Programs</span></h2>
            <p className="max-w-2xl mx-auto text-slate-500 text-lg">
              We offer a wide range of academic programs designed to cater to different stages of a child's development, from nurturing early talents to preparing for competitive futures.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programsData.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group hover:bg-white overflow-hidden"
            >
              <div className={`${program.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                {React.cloneElement(program.icon, { size: 32 })}
              </div>
              <p className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">{program.subHeader}</p>
              <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-primary transition-colors">{program.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8">
                {program.description}
              </p>
              <a href="/admissions" className="text-primary font-bold inline-flex items-center space-x-2 border-b-2 border-primary/20 hover:border-primary transition-all">
                <span>View Details</span>
                <span className="text-xl">→</span>
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <p className="text-slate-500 font-medium mb-8 italic">"Every student at Abhyasa is given personalized attention to ensure their academic path is clear and achievable."</p>
            <a href="/admissions" className="btn-secondary">Join Us Now</a>
        </div>
      </div>
    </section>
  );
};

export default Programs;
