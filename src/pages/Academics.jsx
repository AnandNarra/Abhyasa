import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Microscope, Activity, School, Star, ChevronDown } from 'lucide-react';

const Academics = () => {
    return (
        <div className="pt-24 min-h-screen bg-white">
            <section className="py-16 text-center px-4">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Academic <span className="text-primary italic">Programs</span></h1>
                <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-medium">Excellence through foundation and vision.</p>
                <div className="w-24 h-1 bg-accent mx-auto mt-8 rounded-full" />
            </section>

            <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-16">
                    
                    {/* Primary Programs */}
                    <div className="grid md:grid-cols-2 gap-12 items-center px-4">
                        <div>
                            <h2 className="text-3xl font-extrabold text-slate-800 mb-6 flex items-center">
                                <span className="w-2 h-8 bg-orange-500 rounded-full mr-4"></span>
                                Pre-Primary (KREEDO)
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6 font-medium">
                                Our Pre-Primary section follows the KREEDO system, which focuses on activity-based learning. We believe that play is the highest form of research.
                            </p>
                            <ul className="space-y-4">
                                {['Montessori Method', 'Sensory Development', 'Language & Literacy', 'Mathematical Skills'].map(s => (
                                    <li key={s} className="flex items-center space-x-3 text-slate-700 font-bold">
                                        <Star className="text-orange-500" size={20} />
                                        <span>{s}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-3xl overflow-hidden border border-slate-200 h-[350px]">
                            <img src="https://placehold.co/800x600/f8fafc/475569?text=Pre-Primary+KREEDO" className="w-full h-full object-cover" alt="KREEDO" />
                        </div>
                    </div>

                    {/* Elementery */}
                    <div className="grid md:grid-cols-2 gap-12 items-center px-4">
                        <div className="order-2 md:order-1 rounded-3xl overflow-hidden border border-slate-200 h-[350px]">
                            <img src="https://placehold.co/800x600/f8fafc/475569?text=Digital+Learning" className="w-full h-full object-cover" alt="Elementary" />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="text-3xl font-extrabold text-slate-800 mb-6 flex items-center">
                                <span className="w-2 h-8 bg-emerald-500 rounded-full mr-4"></span>
                                Digital Learning (Onelern)
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6 font-medium">
                                For classes 1 to 5, we use the Onelern digital system to bridge the gap between traditional textbooks and modern interactive learning.
                            </p>
                            <ul className="space-y-4">
                                {['Interactive E-books', 'Adaptive Assessments', 'Personalized Feedback', 'Digital Progress tracking'].map(s => (
                                    <li key={s} className="flex items-center space-x-3 text-slate-700 font-bold">
                                        <BookOpen className="text-emerald-500" size={20} />
                                        <span>{s}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Higher Secondary */}
                    <div className="bg-slate-50 border border-slate-200 p-10 rounded-3xl overflow-hidden px-4 md:px-12">
                         <div className="flex flex-col lg:flex-row gap-12 items-center">
                            <div className="flex-1">
                                <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-slate-800">IIT-Pre Foundation & NEET</h2>
                                <p className="text-lg text-slate-600 leading-relaxed mb-8 font-medium">
                                    Our secondary school (Class 6-10) is heavily focused on competitive exam preparation. We integrate IIT foundation and NEET oriented syllabus alongside regular academic curriculum.
                                </p>
                                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                                     <div className="p-6 bg-white rounded-3xl border border-slate-200">
                                         <h4 className="text-slate-800 font-bold text-xl mb-3 flex items-center"><Microscope className="mr-3 text-accent" /> Medical</h4>
                                         <p className="text-slate-500 text-sm">Biology and medical concepts.</p>
                                     </div>
                                     <div className="p-6 bg-white rounded-3xl border border-slate-200">
                                         <h4 className="text-slate-800 font-bold text-xl mb-3 flex items-center"><GraduationCap className="mr-3 text-accent" /> Engineering</h4>
                                         <p className="text-slate-500 text-sm">Advanced math and physics.</p>
                                     </div>
                                </div>
                            </div>
                            <div className="shrink-0 w-full lg:w-96 rounded-3xl overflow-hidden border border-slate-200">
                                <img src="https://placehold.co/800x600/f8fafc/475569?text=IIT+Pre-Foundation" className="w-full h-80 object-cover" alt="Higher secondary" />
                            </div>
                         </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Academics;
