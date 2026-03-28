import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Camera, Download, Share2 } from 'lucide-react';

const galleryImages = [
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1471&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1532&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1533227268408-a774ad203502?q=80&w=1530&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544391682-178565a538ec?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503676260728-1c00da07bb5e?q=80&w=1469&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1473&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1632&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=1470&auto=format&fit=crop',
];

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      
      {/* Gallery Header */}
      <section className="bg-slate-900 py-32 relative text-center text-white border-b-8 border-accent">
         <div className="absolute inset-0 bg-blue-900/40" />
         <div className="max-w-7xl mx-auto relative z-10 px-4">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">School <span className="text-primary italic">Gallery</span></h1>
            <p className="text-xl md:text-2xl text-slate-300 font-medium max-w-2xl mx-auto">
               Capturing the essence of excellence, creativity, and student life at ABHYASA HIGH SCHOOL.
            </p>
         </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4">
          {galleryImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group overflow-hidden rounded-[3rem] shadow-premium cursor-pointer h-72 lg:h-80"
            >
              <img 
                src={src} 
                alt={`Abhyasa activity ${index + 1}`} 
                className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-2" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 p-8 flex flex-col justify-end items-center">
                 <div className="flex space-x-4 mb-4">
                    <button className="p-3 bg-white text-primary rounded-2xl hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1">
                       <Maximize2 size={20} />
                    </button>
                    <button className="p-3 bg-white text-secondary rounded-2xl hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1">
                       <Download size={20} />
                    </button>
                    <button className="p-3 bg-white text-accent rounded-2xl hover:bg-accent hover:text-white transition-all transform hover:-translate-y-1">
                       <Share2 size={20} />
                    </button>
                 </div>
                 <p className="text-white font-bold uppercase tracking-widest text-xs">Abhyasa Excellence {index + 1}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-16 bg-white rounded-[4rem] text-center shadow-soft border border-slate-100">
           <Camera size={60} className="mx-auto text-primary mb-8" />
           <h3 className="text-3xl font-extrabold text-slate-800 mb-6 px-4">See Our Students In Action Every Day</h3>
           <p className="text-slate-500 max-w-2xl mx-auto mb-10 text-lg leading-relaxed px-4">
              Our campus is constantly buzzing with energy, curious minds, and sports achievements. Follow us on social media for daily updates.
           </p>
           <div className="flex justify-center space-x-6 px-4">
              <a href="#" className="p-5 bg-blue-50 text-blue-600 rounded-3xl hover:bg-blue-600 hover:text-white transition-all shadow-xl">Facebook</a>
              <a href="#" className="p-5 bg-pink-50 text-pink-600 rounded-3xl hover:bg-pink-600 hover:text-white transition-all shadow-xl">Instagram</a>
           </div>
        </div>
      </section>

    </div>
  );
};

export default Gallery;
