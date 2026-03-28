import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Camera } from 'lucide-react';

const galleryImages = [
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1471&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1532&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1533227268408-a774ad203502?q=80&w=1530&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544391682-178565a538ec?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1470&auto=format&fit=crop',
];

const GalleryPreview = () => {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="border-b-4 border-accent text-accent font-bold uppercase tracking-widest text-sm inline-block mb-4 pb-1">Snapshots</h4>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">Learning in <span className="text-primary">Action</span></h2>
            <p className="max-w-xl mx-auto text-slate-500 font-medium text-lg leading-relaxed">
               Step inside ABHYASA HIGH SCHOOL and explore the vibrant environment where students excel in classroom, sports, and creativity.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {galleryImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-[2.5rem] shadow-premium cursor-pointer"
            >
              <img 
                src={src} 
                alt={`School activity ${index + 1}`} 
                className="w-full h-80 object-cover transform transition-all duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <div className="bg-white p-4 rounded-3xl shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500">
                    <Maximize2 size={24} className="text-primary" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="/gallery" className="btn-primary flex items-center mx-auto w-fit space-x-2">
            <Camera size={20} className="mr-2" />
            <span>View Full Gallery</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
