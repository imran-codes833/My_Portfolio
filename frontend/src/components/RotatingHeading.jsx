import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
  { text: 'Building digital', lang: 'English' },
  { text: 'Construyendo experiencias', lang: 'Spanish' },
  { text: 'Créer des expériences', lang: 'French' },
  { text: 'Digitale Erlebnisse', lang: 'German' },
  { text: 'デジタル体験を', lang: 'Japanese' },
  { text: 'Construindo experiências', lang: 'Portuguese' },
  { text: 'Создание цифрового', lang: 'Russian' },
];

const RotatingHeading = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % languages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rotating-heading-container" style={{ height: '1.2em', overflow: 'hidden', position: 'relative' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ display: 'block' }}
        >
          {languages[index].text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default RotatingHeading;
