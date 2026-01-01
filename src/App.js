import React, { useState, useEffect } from 'react';
import { 
  Navigation, Hero, About, Services, WhyChooseUs, 
  MeetTheDentist, Testimonials, Booking, Contact, Footer 
} from './components';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <div className={`App ${isDarkMode ? 'dark-mode' : ''}`}>
      <Navigation isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <MeetTheDentist />
      <Testimonials />
      <Booking />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;