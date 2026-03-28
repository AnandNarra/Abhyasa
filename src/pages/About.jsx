import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, Book, Globe, Users, Award, Shield, Star } from 'lucide-react';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* About Header */}
      <section className="py-16 text-center px-4">
         <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">About Our <span className="text-primary">Journey</span></h1>
         <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto">
           Nurturing character and excellence since inception.
         </p>
         <div className="w-24 h-1 bg-accent mx-auto mt-8 rounded-full" />
      </section>

      {/* Intro */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                 <h2 className="text-3xl font-extrabold text-slate-800 mb-6 flex items-center">
                    <Book className="text-primary mr-3" />
                    School History
                 </h2>
                 <p className="text-lg text-slate-600 leading-relaxed mb-6">
                    Established with a vision to redefine rural and semi-urban education, ABHYASA HIGH SCHOOL started its journey with a handful of students and a big dream. 
                    Today, we stand as one of the most respected institutions in Kamareddy, Telangana.
                 </p>
                 <p className="text-lg text-slate-600 leading-relaxed">
                    Our foundation was built on the values of discipline, curiosity, and academic rigor. Over the years, we have integrated modern technologies while preserving our core principles to provide a holistic environment for students.
                 </p>
              </div>
              <div className="flex-1 px-4">
                 <img 
                    src="https://placehold.co/600x500/f8fafc/475569?text=Classroom" 
                    alt="Classroom" 
                    className="rounded-3xl w-full h-[400px] object-cover border border-slate-200"
                 />
              </div>
           </div>
        </div>
      </section>

      {/* Vision & Mission Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
           <div className="p-10 bg-slate-50 rounded-3xl border border-slate-200 h-full">
              <Globe className="text-primary mb-6" size={48} />
              <h3 className="text-3xl font-extrabold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">To be an institution of global standards that empowers students to lead with courage, innovate with passion, and grow with integrity.</p>
           </div>
           
           <div className="p-10 bg-slate-50 rounded-3xl border border-slate-200 h-full">
              <Star className="text-secondary mb-6" size={48} />
              <h3 className="text-3xl font-extrabold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">To provide every student with a comprehensive, student-centric education that facilitates academic success, emotional intelligence, and social responsibility.</p>
           </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16 px-4">
               <div className="w-full lg:w-2/5 shrink-0">
                  <div className="relative">
                     <img 
                        src="https://placehold.co/600x800/f8fafc/475569?text=Principal" 
                        alt="Principal" 
                        className="w-full rounded-3xl h-[450px] object-cover border border-slate-200"
                     />
                     <div className="mt-6 text-center lg:text-left">
                        <h4 className="font-bold text-xl text-slate-900">Dr. S. Ramesh</h4>
                        <p className="text-slate-500 font-medium">Principal & Academic Director</p>
                     </div>
                  </div>
               </div>
               
               <div className="flex-1 relative">
                  <h2 className="text-4xl font-extrabold text-slate-800 mb-8 flex items-center">
                     <Quote size={32} className="text-slate-400 mr-4" />
                     Principal's Message
                  </h2>
                  <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                     <p>
                        "Education at ABHYASA HIGH SCHOOL is more than just academic success; it's about finding one's purpose and staying committed to lifelong development. Our goal is to ensure every child who walks through our doors is prepared for the world both intellectually and morally."
                     </p>
                     <p>
                        "We focus on creating a supportive environment where students feel safe to ask questions, explore their interests, and develop the grit needed for competitive exams like IIT and NEET. Our specialized 'KREEDO' and 'Onelern' systems ensure learning starts early with curiosity-driven methods."
                     </p>
                     <p className="italic font-bold text-slate-900">
                        "Your child's success is our primary responsibility."
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h2 className="text-5xl font-extrabold text-slate-800 mb-6">Our Proud Moments</h2>
           <div className="w-24 h-1.5 bg-accent mx-auto rounded-full mb-8" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
           {[
              { count: '100%', title: 'Board Results' },
              { count: '250+', title: 'Olympiad Ranks' },
              { count: '15+', title: 'Years Excellence' },
              { count: '1000+', title: 'Future Careers' }
           ].map((item, idx) => (
             <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-soft border border-slate-100 text-center transform hover:-translate-y-2 transition-transform duration-300">
                <div className="text-primary text-5xl font-black mb-4">{item.count}</div>
                <div className="text-slate-600 font-bold uppercase tracking-widest text-sm">{item.title}</div>
             </div>
           ))}
        </div>
      </section>

    </div>
  );
};

export default About;
