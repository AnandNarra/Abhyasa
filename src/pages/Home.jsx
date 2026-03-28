import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import Programs from '../components/Programs';
import FacilitiesSection from '../components/FacilitiesSection';
import ContactCTA from '../components/ContactCTA';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="overflow-hidden">
      <Hero />
      <AboutSection />
      <div id="programs">
        <Programs />
      </div>
      <FacilitiesSection />

    </div>
  );
};

export default Home;
