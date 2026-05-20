import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, Info, Check, X, Shield, CreditCard, Zap } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsList = [
    {
      id: 1,
      title: 'ProConnect 360 – SaaS LMS Platform',
      category: 'laravel-vue',
      image: '/lms_cover.png',
      liveLink: 'https://lms.proedge360.in/login',
      description: 'Multi-role LMS and Event Management Platform with RBAC dashboards, payment gateway integration, course management, event ticketing, and admin analytics.',
      tags: ['Laravel 11', 'Vue.js', 'MySQL', 'Stripe', 'Razorpay', 'Bootstrap'],
      features: [
        'Multi-role access control (Admin, Instructor, Student, Event Manager)',
        'Payment gateway integrations with Stripe and Razorpay',
        'Course creation, lessons management, and student progress tracking',
        'Event ticketing module with PDF ticket generation',
        'Detailed sales reporting and performance analytics dashboards'
      ],
      challenge: 'Managing real-time payment states and syncing student enrollments securely under heavy traffic.',
      solution: 'Implemented robust webhook handlers with queue processing to handle Stripe/Razorpay events asynchronously.'
    },
    {
      id: 2,
      title: 'FarmHouseListing Platform',
      category: 'react-php',
      image: '/farmhouse_cover.png',
      liveLink: 'https://bookmyfarmhouse.co.in',
      description: 'Farmhouse rental and booking platform with authentication, booking management, admin dashboard, and payment integration.',
      tags: ['React.js', 'PHP', 'MySQL', 'Tailwind CSS', 'REST API'],
      features: [
        'Interactive booking calendar and date range validation',
        'Custom admin panel for managing listings, pricing, and bookings',
        'User authentication and profile booking history',
        'Secure billing and booking receipt generation',
        'Dynamic search and filters by location, price, and amenities'
      ],
      challenge: 'Ensuring calendar synchronization to prevent double-bookings of farmhouses.',
      solution: 'Created an atomic database transaction layer in MySQL that locks booking dates during transaction validation.'
    },
    {
      id: 3,
      title: 'Glacier Enterprise Platform',
      category: 'laravel-vue',
      image: '/enterprise_cover.png',
      liveLink: 'https://conquerbeta.theglaciergroup.net/',
      description: 'Enterprise management platform with role-based dashboards, customer/equipment management, and real-time communication using Pusher.',
      tags: ['Laravel', 'Vue.js', 'Pusher', 'MySQL', 'Bootstrap', 'WebSockets'],
      features: [
        'Real-time workspace notifications and direct messaging using Pusher',
        'Custom dashboard displaying equipment health telemetry',
        'Advanced CRM for customer relationship management and pipeline tracking',
        'Role-Based Access Control (RBAC) separating field engineers from management',
        'Automated daily PDF report compilation and email dispatches'
      ],
      challenge: 'Synchronizing high-frequency real-time updates across multiple engineering dashboards without API rate limit exhaustion.',
      solution: 'Designed WebSocket event broadcasting using Pusher with optimized payload batching in Laravel.'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsList 
    : projectsList.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-20 px-6 lg:px-12 overflow-hidden">
      {/* Ambient backgrounds */}
      <div className="glow-blur bg-brand-primary w-80 h-80 bottom-1/4 -left-20" />
      <div className="glow-blur bg-brand-secondary w-72 h-72 top-10 right-10" />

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
            <FolderGit2 size={12} className="text-brand-primary" />
            Featured Projects
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white"
          >
            Showcasing My <span className="text-gradient-purple-cyan">Production Works</span>
          </motion.h2>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center gap-3 mb-12">
          {[
            { label: 'All Projects', value: 'all' },
            { label: 'Laravel & Vue', value: 'laravel-vue' },
            { label: 'React & PHP', value: 'react-php' }
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`relative px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold font-display transition-all duration-300 cursor-pointer ${
                filter === tab.value
                  ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
                  : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800/80 text-gray-600 dark:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-panel border border-light-border dark:border-dark-border rounded-3xl overflow-hidden flex flex-col group hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/30 transition-all duration-300"
              >
                {/* Project Image Panel */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-dark-bg border-b border-light-border dark:border-dark-border">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-xs font-bold font-display px-2.5 py-1 rounded bg-brand-primary/80 backdrop-blur-sm uppercase">
                      {project.category.replace('-', ' & ')}
                    </span>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-500 dark:text-gray-400">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-brand-primary/10 text-brand-primary">
                        +{project.tags.length - 3} More
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-gray-800 dark:text-white mb-2 leading-tight group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed mb-6 flex-grow line-clamp-3">
                    {project.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-grow py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-800 dark:text-white font-bold text-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Live Demo
                      <ExternalLink size={12} />
                    </a>
                    
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2.5 rounded-xl border border-brand-primary/30 text-brand-primary hover:bg-brand-primary hover:text-white transition-all flex items-center justify-center cursor-pointer"
                      title="View Project Specifications"
                    >
                      <Info size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Modal Popup */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/40 dark:bg-black/60 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="w-full max-w-3xl glass-panel border border-light-border dark:border-dark-border rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
              >
                {/* Modal Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b border-light-border dark:border-dark-border bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm">
                  <h3 className="font-display text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                    <FolderGit2 size={18} className="text-brand-primary" />
                    Project Specifications
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-850 hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-500 dark:text-gray-400 transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Modal Content Scroll Area */}
                <div className="p-6 overflow-y-auto space-y-6">
                  {/* Title & Image Banner */}
                  <div>
                    <h4 className="font-display text-2xl font-black text-gray-900 dark:text-white mb-4">
                      {selectedProject.title}
                    </h4>
                    <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-gray-150 dark:bg-dark-bg border border-light-border dark:border-dark-border">
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Core Tag list */}
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Technologies Used</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="text-xs font-bold px-3 py-1 rounded-xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400">Overview</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Key Features Bullet Points */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400">Key Features</h5>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex gap-2.5 text-sm text-gray-650 dark:text-gray-300 leading-normal font-sans">
                          <Check size={14} className="text-brand-secondary flex-shrink-0 mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Challenge & Solution details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-light-border dark:border-dark-border">
                    <div className="p-4 rounded-2xl bg-pink-50/20 dark:bg-pink-950/10 border border-pink-500/10">
                      <h6 className="flex items-center gap-1 text-xs font-bold text-pink-600 dark:text-pink-400 uppercase tracking-wider mb-1.5">
                        <Shield size={12} />
                        Engineering Challenge
                      </h6>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                        {selectedProject.challenge}
                      </p>
                    </div>
                    
                    <div className="p-4 rounded-2xl bg-emerald-50/20 dark:bg-emerald-950/10 border border-emerald-500/10">
                      <h6 className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1.5">
                        <Zap size={12} />
                        Implemented Solution
                      </h6>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-light-border dark:border-dark-border bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2 rounded-xl border border-gray-300 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-bold text-xs hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    Visit Live Project
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
