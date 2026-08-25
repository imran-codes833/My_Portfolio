import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './TopLanguagesBar.css';

const languages = [
  'C++', 'Python', 'PHP', 'Laravel', 'JavaScript', 'TypeScript', 'React', 'Django', 
  'Node.js', 'PostgreSQL', 'SQLite', 'HTML5', 'CSS3', 'Framer Motion', 'Vite', 'Git',
  'Java', 'C#', 'Go', 'Ruby', 'Flutter', 'Swift', 'Docker', 'AWS'
];

const TopLanguagesBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="top-languages-bar"
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{ y: -32 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="marquee-wrapper">
            <motion.div 
              className="marquee-content"
              animate={{ x: [0, -2000] }}
              transition={{ 
                repeat: Infinity, 
                duration: 40, 
                ease: "linear" 
              }}
            >
              {[...languages, ...languages, ...languages, ...languages].map((lang, index) => (
                <span key={index} className="lang-item">
                  <span className="dot">•</span>
                  {lang}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TopLanguagesBar;
