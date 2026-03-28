import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Contact Header */}
      <section className="py-16 text-center px-4">
         <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Get In <span className="text-primary italic">Touch</span></h1>
         <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-medium">
            We’d love to hear from you. Our team is ready to answer all your queries.
         </p>
         <div className="w-24 h-1 bg-accent mx-auto mt-8 rounded-full mb-8" />
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid lg:grid-cols-2 gap-12">
            
            <div className="space-y-10 flex flex-col">
               <h2 className="text-3xl font-extrabold text-slate-800 mb-4">School Contact Information</h2>
               
               <div className="grid gap-6">
                  <div className="flex items-start space-x-4">
                     <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-primary shrink-0">
                        <MapPin size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 mb-1">Address</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           Opp. Union Bank, NGOS Colony,<br />Kamareddy, Telangana 503111
                        </p>
                     </div>
                  </div>

                  <div className="flex items-start space-x-4">
                     <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-secondary shrink-0">
                        <Phone size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 mb-1">Phone</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           +91 9494371456<br />+91 08468 223456
                        </p>
                     </div>
                  </div>

                  <div className="flex items-start space-x-4">
                     <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-accent shrink-0">
                        <Mail size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 mb-1">Email</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           info@abhyasaschool.com<br />admissions@abhyasaschool.com
                        </p>
                     </div>
                  </div>

                  <div className="flex items-start space-x-4">
                     <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-emerald-500 shrink-0">
                        <Clock size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 mb-1">Working Hours</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           Mon - Sat: 8:30 AM - 5:00 PM<br />Sunday: Closed
                        </p>
                     </div>
                  </div>
               </div>

               {/* Google Maps Embed */}
               <div className="mt-8">
                  <div className="rounded-3xl overflow-hidden border border-slate-200 h-[300px]">
                     <iframe 
                       title="Abhyasa School location"
                       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15147.545806657805!2d78.3308836!3d18.318281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcdd320349479b1%3A0xe549cd97b98d363f!2sUnion%20Bank%20Of%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                       width="100%" 
                       height="100%" 
                       style={{ border: 0 }} 
                       allowFullScreen="" 
                       loading="lazy"
                     ></iframe>
                  </div>
               </div>
            </div>

            <div className="flex flex-col">
               <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 h-full">
                  <ContactForm />
               </div>
            </div>

         </div>
      </section>

    </div>
  );
};

export default Contact;
