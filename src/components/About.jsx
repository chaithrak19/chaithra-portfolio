import React from 'react';
import { User, Code, Blocks, ShieldCheck, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const qualities = [
    { icon: <Code size={20} />, title: 'Full Stack Development', desc: 'Crafting pixel-perfect frontend layouts and structuring efficient backend architectures.' },
    { icon: <Blocks size={20} />, title: 'Scalable Architectures', desc: 'Designing and building microservices, RESTful APIs, and SaaS databases optimized for load.' },
    { icon: <ShieldCheck size={20} />, title: 'RBAC Security', desc: 'Implementing strict Role-Based Access Control dashboards and data-privacy policies.' },
    { icon: <HeartHandshake size={20} />, title: 'Product Lifecycle', desc: 'Managing complete project lifecycles from concept and requirements to AWS deployment.' }
  ];

  return (
    <section id="about" className="relative py-20 px-6 lg:px-12 overflow-hidden">
      {/* Glow highlight */}
      <div className="glow-blur bg-brand-primary w-80 h-80 top-1/2 -right-20" />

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
            <User size={12} className="text-brand-primary" />
            About Me
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white"
          >
            Passionate About Crafting <span className="text-gradient-purple-cyan">Excellent Web Products</span>
          </motion.h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Bio Statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="font-display text-2xl font-bold text-gray-800 dark:text-gray-100">
              Who is <span className="text-brand-primary">Chaithra K</span>?
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 font-sans text-base sm:text-lg leading-relaxed">
              Results-driven Full Stack Developer with 3+ years of experience building scalable SaaS applications, enterprise systems, LMS platforms, and interactive web applications using Laravel, React.js, Vue.js, and MySQL. Experienced in complete product development lifecycle from requirement gathering to deployment.
            </p>

            <p className="text-gray-600 dark:text-gray-300 font-sans text-base leading-relaxed">
              I specialize in bridging the gap between elegant frontend interfaces and robust, scalable backend architectures. I love solving complex data flows, integrating secure payment gateways, and establishing custom role-based management dashboards.
            </p>

            {/* Micro Qualities List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              {qualities.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-gray-800 dark:text-gray-100 mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Visual Card Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Outline Card Decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-3xl blur-md opacity-25" />
            
            {/* Information Glass Panel */}
            <div className="relative glass-panel rounded-3xl p-8 border border-light-border dark:border-dark-border">
              <div className="flex justify-center mb-6">
                <div className="relative w-28 h-28 rounded-3xl bg-gradient-to-br from-brand-primary to-brand-secondary p-1">
                  <div className="w-full h-full bg-light-bg dark:bg-dark-bg rounded-[22px] flex items-center justify-center font-display text-4xl font-extrabold text-brand-primary shadow-inner">
                    CK
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-3">
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Position</span>
                  <span className="text-sm font-bold text-gray-800 dark:text-gray-100">Full Stack Engineer</span>
                </div>
                <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-3">
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Location</span>
                  <span className="text-sm font-bold text-gray-800 dark:text-gray-100">India</span>
                </div>
                <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-3">
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Primary Tech</span>
                  <span className="text-sm font-bold text-gray-800 dark:text-gray-100">Laravel / React / Vue</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Work Setup</span>
                  <span className="text-sm font-bold text-brand-secondary">Full Time / Remote</span>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <a
                  href="#contact"
                  className="px-6 py-2.5 rounded-xl border border-brand-primary text-brand-primary dark:text-purple-300 dark:border-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-300 font-semibold text-sm cursor-pointer select-none"
                >
                  Let's Work Together
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
