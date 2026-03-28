import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-premium py-1' : 'bg-white py-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 py-1 overflow-hidden">
            <img 
              src="/logo.png" 
              alt="Abhyasa Logo" 
              className="h-12 sm:h-14 lg:h-16 object-contain shrink-0 transition-all duration-300" 
            />
            <div className="flex flex-col justify-center transform lg:translate-y-1">
              <h1 className="text-[22px] sm:text-[28px] lg:text-[34px] font-black text-[#0B1727] leading-none tracking-widest uppercase">
                ABHYASA
              </h1>
              <div className="bg-[#FF0000] text-white text-[7px] sm:text-[9px] lg:text-[11px] font-bold tracking-[0.4em] px-2 py-[2px] mt-1 w-[105%] -ml-1 text-center uppercase">
                High School
              </div>
              <p className="text-[#333] text-[7px] sm:text-[9px] lg:text-[10px] font-medium mt-1 tracking-tight text-center sm:text-left whitespace-nowrap">
                IIT-Pre Foundation | Medical | Olympiads
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${location.pathname === link.path ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/admissions" className="btn-primary scale-90">
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary transition-colors focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute w-full bg-white transition-all duration-300 shadow-xl overflow-hidden ${isOpen ? 'max-h-[500px] border-b border-gray-100' : 'max-h-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-4 text-base font-medium rounded-lg ${location.pathname === link.path ? 'bg-blue-50 text-primary' : 'text-gray-700 hover:bg-gray-50 hover:text-primary'}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 px-3">
            <Link
              to="/admissions"
              onClick={() => setIsOpen(false)}
              className="w-full btn-primary text-center block"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
