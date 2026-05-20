import React from 'react';
import { Calendar, Building, ShieldCheck, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  const experiencesList = [
    {
      id: 1,
      company: 'One Planet Technologies LLP',
      role: 'Software Engineer – Full Stack Developer',
      duration: 'Aug 2025 – Present',
      points: [
        'Architecting and building production-ready Laravel & React/Vue SaaS web applications.',
        'Developing highly optimized relational databases and index structures in MySQL.',
        'Refactoring legacy structures into modern reusable REST APIs and single-page clients.',
        'Mentoring junior engineers and structuring DevOps pipelines with Docker.'
      ],
      current: true
    },
    {
      id: 2,
      company: 'BIT Creations Pvt. Ltd.',
      role: 'Software Engineer – Full Stack Developer',
      duration: 'May 2023 – Jun 2025',
      points: [
        'Built role-based dashboard telemetry systems and analytics workspaces.',
        'Integrated Stripe and Razorpay checkout processors with secure webhook listeners.',
        'Implemented real-time notification brokers and socket networks using Pusher.',
        'Collaborated directly with client managers from design drafts to production launches.'
      ],
      current: false
    }
  ];

  return (
    <section id="experience" className="relative py-20 px-6 lg:px-12 overflow-hidden bg-gray-50/50 dark:bg-dark-bg/30">
      {/* Background glow highlights */}
      <div className="glow-blur bg-brand-primary w-80 h-80 top-1/4 -right-10" />
      <div className="glow-blur bg-brand-secondary w-72 h-72 bottom-1/4 -left-10" />

      <div className="max-w-5xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3 select-none"
          >
            <Briefcase size={12} className="text-brand-primary" />
            Career History
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white"
          >
            My Professional <span className="text-gradient-purple-cyan">Timeline</span>
          </motion.h2>
        </div>

        {/* Timeline Content */}
        <div className="relative mt-12">
          
          {/* Vertical connecting line (Desktop center, Mobile left side) */}
          <div className="absolute left-[23px] md:left-1/2 top-2 bottom-2 w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-primary via-brand-secondary to-gray-200 dark:to-gray-850" />

          <div className="space-y-12">
            {experiencesList.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              
              return (
                <div 
                  key={exp.id} 
                  className={`flex flex-col md:flex-row relative items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Glowing Node */}
                  <div className="absolute left-[23px] md:left-1/2 top-4 w-6 h-6 rounded-full -translate-x-1/2 bg-light-bg dark:bg-dark-bg border-4 border-brand-primary z-20 flex items-center justify-center">
                    {exp.current && (
                      <span className="w-2 h-2 rounded-full bg-brand-secondary animate-ping absolute" />
                    )}
                    <span className={`w-1.5 h-1.5 rounded-full ${exp.current ? 'bg-brand-secondary' : 'bg-gray-300 dark:bg-gray-700'}`} />
                  </div>

                  {/* Left Column Spacer (Desktop) / Column content (Mobile) */}
                  <div className="w-full md:w-1/2" />

                  {/* Right Column Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 18 }}
                    className={`w-full md:w-[calc(50%-32px)] pl-12 md:pl-0 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="glass-panel border border-light-border dark:border-dark-border rounded-3xl p-6 sm:p-8 hover:border-brand-primary/20 dark:hover:border-brand-primary/30 transition-all duration-300 select-none shadow-sm relative group">
                      
                      {/* Timeline Duration Tag (Positioned inside card header) */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-light-border dark:border-dark-border pb-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-brand-primary uppercase tracking-wide">
                          <Calendar size={13} />
                          {exp.duration}
                        </div>
                        {exp.current && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-secondary/15 text-brand-secondary border border-brand-secondary/20 uppercase tracking-wide">
                            Active
                          </span>
                        )}
                      </div>

                      {/* Job Title & Company */}
                      <h3 className="font-display text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-1.5 group-hover:text-brand-primary transition-colors">
                        {exp.role}
                      </h3>
                      
                      <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 font-medium mb-5">
                        <Building size={14} className="text-gray-400" />
                        {exp.company}
                      </div>

                      {/* Achievement bullet points */}
                      <ul className="space-y-3">
                        {exp.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex gap-2.5 text-sm text-gray-600 dark:text-gray-300 leading-normal font-sans">
                            <ShieldCheck size={14} className="text-brand-secondary flex-shrink-0 mt-1" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </motion.div>
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
