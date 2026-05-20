import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Mail, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const titles = [
    'Full Stack Developer',
    'Laravel Developer',
    'React.js Developer',
    'Software Engineer'
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const fullWord = titles[currentWordIndex];
      
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause at full word
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  // Tech badges configuration
  const techBadges = [
    { name: 'Laravel', color: 'from-orange-500/20 to-red-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30', floatDuration: 4.5, delay: 0 },
    { name: 'React.js', color: 'from-cyan-500/20 to-blue-500/20 text-cyan-600 dark:text-cyan-400 border-cyan-500/30', floatDuration: 5.2, delay: 0.5 },
    { name: 'Vue.js', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30', floatDuration: 4.8, delay: 1 },
    { name: 'MySQL', color: 'from-blue-500/20 to-indigo-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30', floatDuration: 5.5, delay: 0.3 },
    { name: 'Tailwind', color: 'from-sky-500/20 to-cyan-500/20 text-sky-600 dark:text-sky-400 border-sky-500/30', floatDuration: 4.2, delay: 0.8 },
    { name: 'PHP', color: 'from-indigo-500/20 to-purple-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/30', floatDuration: 5.0, delay: 1.2 }
  ];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center justify-center pt-24 pb-16 sm:pb-24 overflow-hidden px-6 lg:px-12">
      {/* Background glow effects */}
      <div className="glow-blur bg-brand-primary w-72 h-72 top-1/4 left-1/4" />
      <div className="glow-blur bg-brand-secondary w-80 h-80 bottom-1/4 right-1/4" />

      <div className="max-w-5xl mx-auto text-center z-10">
        {/* Available for hire badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary text-xs font-semibold mb-6 select-none"
        >
          <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
          Available for New Opportunities
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.1] mb-6"
        >
          Hi, I am <span className="text-gradient-purple-cyan">Chaithra K</span>
          <br />
          <span className="inline-block mt-2 min-h-[1.2em] font-sans font-bold text-2xl sm:text-4xl md:text-5xl text-gray-800 dark:text-gray-200">
            {currentText}
            <span className="text-brand-primary inline-block animate-pulse w-[3px] ml-1 bg-brand-primary h-[0.9em] align-middle" style={{ content: '""' }} />
          </span>
        </motion.h1>

        {/* Hero Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-base sm:text-lg md:text-xl font-medium leading-relaxed mb-4"
        >
          Designing, building, and shipping scalable web applications with 3+ years of experience.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400 mb-10 font-sans tracking-wide"
        >
          Bengaluru, Karnataka &bull; chaithravalanja@gmail.com &bull; +91 9743108890
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={() => scrollTo('projects')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group"
          >
            View Projects
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          
          <a
            href="/chaithrak-cv-(2026-updated).pdf"
            download="Chaithra_K_Resume.pdf"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-gray-300 dark:border-gray-800 hover:border-brand-primary/50 text-gray-800 dark:text-white font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-900/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
          >
            Download Resume
            <Download size={16} />
          </a>

          <button
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-gray-300 dark:border-gray-800 hover:border-brand-secondary/50 text-gray-800 dark:text-white font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-900/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
          >
            Contact Me
            <Mail size={16} />
          </button>
        </motion.div>

        {/* Floating tech stack badges */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-3xl mx-auto px-4">
          {techBadges.map((badge, idx) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -8, 0]
              }}
              transition={{
                delay: idx * 0.1,
                y: {
                  duration: badge.floatDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: badge.delay
                }
              }}
              className={`px-4 py-2 rounded-xl bg-gradient-to-br border text-xs sm:text-sm font-bold font-display shadow-sm select-none ${badge.color}`}
            >
              {badge.name}
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-8 flex flex-col items-center gap-1 cursor-pointer sm:absolute sm:bottom-8 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2"
          onClick={() => scrollTo('about')}
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold select-none">Scroll Down</span>
          <ArrowDown size={14} className="text-gray-400 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
