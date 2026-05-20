import React from 'react';
import { motion } from 'framer-motion';
import { Database, Laptop, Wrench, BrainCircuit, CheckCircle2 } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Backend',
      icon: <Database className="text-purple-500" size={22} />,
      gradient: 'from-purple-500/20 to-indigo-500/20 hover:border-purple-500/40',
      skills: [
        { name: 'PHP', level: 'Expert' },
        { name: 'Laravel 10/11', level: 'Expert' },
        { name: 'REST APIs', level: 'Expert' },
        { name: 'MySQL', level: 'Advanced' },
        { name: 'CodeIgniter', level: 'Intermediate' }
      ]
    },
    {
      title: 'Frontend',
      icon: <Laptop className="text-cyan-500" size={22} />,
      gradient: 'from-cyan-500/20 to-blue-500/20 hover:border-cyan-500/40',
      skills: [
        { name: 'React.js', level: 'Advanced' },
        { name: 'Vue.js', level: 'Advanced' },
        { name: 'Tailwind CSS', level: 'Expert' },
        { name: 'Bootstrap 5', level: 'Expert' },
        { name: 'JavaScript ES6', level: 'Advanced' }
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: <Wrench className="text-pink-500" size={22} />,
      gradient: 'from-pink-500/20 to-rose-500/20 hover:border-pink-500/40',
      skills: [
        { name: 'Git/GitHub', level: 'Advanced' },
        { name: 'Docker', level: 'Intermediate' },
        { name: 'Vite', level: 'Advanced' },
        { name: 'Pusher (Realtime)', level: 'Advanced' },
        { name: 'Stripe', level: 'Advanced' },
        { name: 'Razorpay', level: 'Advanced' }
      ]
    },
    {
      title: 'AI & Productivity',
      icon: <BrainCircuit className="text-emerald-500" size={22} />,
      gradient: 'from-emerald-500/20 to-teal-500/20 hover:border-emerald-500/40',
      skills: [
        { name: 'GPT Models', level: 'Advanced' },
        { name: 'Claude', level: 'Advanced' },
        { name: 'Cursor AI', level: 'Expert' },
        { name: 'Prompt Eng.', level: 'Advanced' }
      ]
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="skills" className="relative py-20 px-6 lg:px-12 overflow-hidden bg-gray-50/20 dark:bg-dark-bg/10">
      {/* Background glow highlights */}
      <div className="glow-blur bg-brand-secondary w-72 h-72 top-1/3 left-10" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3 select-none"
          >
            <BrainCircuit size={12} className="text-brand-primary" />
            Skills & Abilities
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white"
          >
            My Technical <span className="text-gradient-purple-pink">Superpowers</span>
          </motion.h2>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className={`glass-panel rounded-3xl p-6 sm:p-8 border border-light-border dark:border-dark-border bg-gradient-to-br transition-all duration-300 group hover:scale-[1.01] ${category.gradient}`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-2xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.skills.map((skill) => (
                  <div 
                    key={skill.name} 
                    className="flex flex-col gap-1.5 p-3 rounded-2xl bg-light-bg/50 dark:bg-dark-bg/40 border border-light-border/40 dark:border-dark-border/40 hover:border-brand-primary/25 dark:hover:border-brand-primary/25 hover:bg-light-bg dark:hover:bg-dark-bg transition-colors duration-300"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                        <CheckCircle2 size={13} className="text-brand-primary" />
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary uppercase tracking-wide">
                        {skill.level}
                      </span>
                    </div>
                    {/* Visual indicators */}
                    <div className="h-1 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
                        style={{ 
                          width: skill.level === 'Expert' ? '95%' : 
                                 skill.level === 'Advanced' ? '85%' : '65%' 
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
