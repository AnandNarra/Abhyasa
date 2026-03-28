import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 px-4">
          
          {/* Brand/About Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 py-1 overflow-hidden">
              <img 
                src="/logo.png" 
                alt="Abhyasa Logo" 
                className="h-12 sm:h-14 lg:h-16 object-contain shrink-0 transition-all duration-300 opacity-90" 
              />
              <div className="flex flex-col justify-center transform lg:translate-y-1">
                <h1 className="text-[22px] sm:text-[28px] lg:text-[34px] font-black text-white leading-none tracking-widest uppercase opacity-90">
                  ABHYASA
                </h1>
                <div className="bg-[#FF0000] text-white text-[7px] sm:text-[9px] lg:text-[11px] font-bold tracking-[0.4em] px-2 py-[2px] mt-1 w-[105%] -ml-1 text-center uppercase opacity-90">
                  High School
                </div>
                <p className="text-gray-400 text-[7px] sm:text-[9px] lg:text-[10px] font-medium mt-1 tracking-tight text-center sm:text-left whitespace-nowrap">
                  IIT-Pre Foundation | Medical | Olympiads
                </p>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              ABHYASA HIGH SCHOOL is committed to providing quality education with focus on holistic development and academic excellence for students from Nursery to Class 10.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors">
                FB
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-pink-600 hover:text-white transition-colors">
                IG
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-400 hover:text-white transition-colors">
                TW
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-colors">
                YT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h3 className="text-xl font-bold text-white mb-8 border-b-2 border-primary w-fit pb-1">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Academics', 'Admissions', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`} 
                    className="hover:text-primary transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 transition-all overflow-hidden inline-block mr-0 group-hover:mr-2">›</span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8 border-b-2 border-primary w-fit pb-1">Our Programs</h3>
            <ul className="space-y-4">
              {['Foundation', 'Medical', 'Olympiads', 'IIT / NEET', 'KREEDO', 'Onelern'].map((item) => (
                <li key={item} className="flex items-center">
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full mr-3"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8 border-b-2 border-primary w-fit pb-1">Contact Us</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="text-primary mt-1 mr-4 shrink-0" size={24} />
                <p>Opp. Union Bank, NGOS Colony, Kamareddy, Telangana 503111 (Near Bus Station)</p>
              </div>
              <div className="flex items-center">
                <Phone className="text-primary mr-4 shrink-0" size={22} />
                <p>+91 9494371456</p>
              </div>
              <div className="flex items-center">
                <Mail className="text-primary mr-4 shrink-0" size={22} />
                <p>info@abhyasachool.com</p>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 mt-10 border-t border-slate-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} ABHYASA HIGH SCHOOL. All Rights Reserved.</p>
          <p className="mt-2">Designed with ❤️ for Excellence</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
