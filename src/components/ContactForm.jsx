import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, MailWarning } from 'lucide-react';

const ContactForm = () => {
  const formRef = useRef();
  const [status, setStatus] = useState(null); // 'sending', 'success', 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Replace with actual Service ID, Template ID, and Public Key if available
    // Otherwise, this serves as a robust UI demonstration
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          setStatus('success');
          formRef.current.reset();
          setTimeout(() => setStatus(null), 5000);
      }, (error) => {
          console.log(error.text);
          setStatus('error');
          setTimeout(() => setStatus(null), 5000);
      });
  };

  return (
    <div className="bg-white p-12 lg:p-16 rounded-[4rem] shadow-premium border border-slate-100">
      <h2 className="text-4xl font-extrabold text-slate-800 mb-10 text-center lg:text-left">Send Us A <span className="text-secondary underline underline-offset-8">Message</span></h2>
      
      <form ref={formRef} onSubmit={sendEmail} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-2">Full Name</label>
            <input 
              type="text" 
              name="user_name" 
              placeholder="John Doe" 
              required 
              className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-3xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300 font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-2">Phone Number</label>
            <input 
              type="tel" 
              name="user_phone" 
              placeholder="+91 12345 67890" 
              required 
              className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-3xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300 font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-2">Email Address</label>
          <input 
            type="email" 
            name="user_email" 
            placeholder="john@example.com" 
            required 
            className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-3xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300 font-medium"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-2">Message</label>
          <textarea 
            name="message" 
            rows="6" 
            placeholder="How can we help you?" 
            required 
            className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-3xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300 font-medium resize-none"
          ></textarea>
        </div>

        <button 
          type="submit" 
          disabled={status === 'sending'}
          className={`w-full py-5 rounded-full font-extrabold text-xl flex items-center justify-center space-x-4 transition-all transform hover:-translate-y-2 shadow-2xl ${status === 'sending' ? 'bg-slate-400 cursor-not-allowed text-white' : 'bg-primary text-white hover:bg-blue-700'}`}
        >
          {status === 'sending' ? (
            <span>Sending...</span>
          ) : (
            <>
              <Send size={24} />
              <span>Send Message</span>
            </>
          )}
        </button>

        {status === 'success' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-4 p-6 bg-emerald-50 text-emerald-700 rounded-3xl border border-emerald-200"
          >
            <CheckCircle size={28} />
            <p className="font-bold">Thank you! Your message has been sent successfully.</p>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-4 p-6 bg-red-50 text-red-700 rounded-3xl border border-red-200"
          >
            <MailWarning size={28} />
            <p className="font-bold">Oops! Something went wrong. Please try again later.</p>
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
