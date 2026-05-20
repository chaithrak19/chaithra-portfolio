import React, { useState } from 'react';
import { Mail, FileText, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LinkedinIcon = ({ className, size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ className, size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactMethods = [
    {
      icon: <Mail className="text-purple-500" size={20} />,
      label: 'Email Me Directly',
      value: 'chaithravalanja@gmail.com', // placeholder but realistic
      href: 'mailto:chaithravalanja@gmail.com',
      badge: 'Email'
    },
    {
      icon: <LinkedinIcon className="text-blue-500" size={20} />,
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/chaithra-k',
      href: 'https://linkedin.com', // placeholder
      badge: 'Connect'
    },
    {
      icon: <GithubIcon className="text-gray-900 dark:text-white" size={20} />,
      label: 'GitHub Repositories',
      value: 'github.com/chaithra-k',
      href: 'https://github.com', // placeholder
      badge: 'Projects'
    },
    {
      icon: <FileText className="text-emerald-500" size={20} />,
      label: 'Curriculum Vitae',
      value: 'Chaithra_K_Resume.pdf',
      href: '/chaithrak-cv-(2026-updated).pdf',
      download: true,
      badge: 'Resume'
    }
  ];

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API dispatch delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1800);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="relative py-20 px-6 lg:px-12 overflow-hidden">
      {/* Background glow highlights */}
      <div className="glow-blur bg-brand-primary w-80 h-80 bottom-1/4 -right-10" />
      <div className="glow-blur bg-brand-secondary w-72 h-72 top-10 left-10" />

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
            <Send size={12} className="text-brand-primary" />
            Contact Me
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white"
          >
            Let's Build Something <span className="text-gradient-purple-cyan">Incredible</span>
          </motion.h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct channels */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-gray-800 dark:text-white mb-2">
                Connect Directly
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed mb-6">
                Have an project discussion, job opportunity, or just want to chat about code? Feel free to reach out via these social nodes. I usually reply within 24 hours.
              </p>
            </div>

            {/* Methods list */}
            <div className="space-y-4 flex-grow">
              {contactMethods.map((method, idx) => {
                const cardContent = (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border shadow-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      {method.icon}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-center mb-0.5">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{method.label}</span>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary uppercase tracking-wider">
                          {method.badge}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-150 truncate">
                        {method.value}
                      </p>
                    </div>
                  </div>
                );

                const classes = "block glass-panel border border-light-border dark:border-dark-border p-4 rounded-2xl hover:border-brand-primary/20 dark:hover:border-brand-primary/30 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 group";

                if (method.download) {
                  return (
                    <a key={idx} href={method.href} download={method.value} className={classes}>
                      {cardContent}
                    </a>
                  );
                }

                return (
                  <a key={idx} href={method.href} target="_blank" rel="noopener noreferrer" className={classes}>
                    {cardContent}
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel border border-light-border dark:border-dark-border rounded-3xl p-6 sm:p-8 relative h-full flex flex-col justify-center">
              
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-sans glass-input transition-colors ${
                      errors.name ? 'border-pink-500/50 focus:border-pink-500' : ''
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-pink-500 font-sans">
                      <AlertCircle size={12} />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-sans glass-input transition-colors ${
                      errors.email ? 'border-pink-500/50 focus:border-pink-500' : ''
                    }`}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-pink-500 font-sans">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-sans glass-input transition-colors ${
                      errors.subject ? 'border-pink-500/50 focus:border-pink-500' : ''
                    }`}
                    placeholder="How can I help you?"
                  />
                  {errors.subject && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-pink-500 font-sans">
                      <AlertCircle size={12} />
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-sans glass-input transition-colors resize-none ${
                      errors.message ? 'border-pink-500/50 focus:border-pink-500' : ''
                    }`}
                    placeholder="Enter your message details..."
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-pink-500 font-sans">
                      <AlertCircle size={12} />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-sm hover:shadow-lg hover:shadow-brand-primary/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:scale-100 disabled:pointer-events-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer select-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>

              {/* Success Modal Overlay */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-light-bg/95 dark:bg-dark-bg/95 rounded-3xl flex flex-col items-center justify-center p-8 text-center z-20 border border-light-border dark:border-dark-border"
                  >
                    <motion.div
                      initial={{ scale: 0.8, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.8, y: 15 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6 border border-emerald-500/20 shadow-md">
                        <CheckCircle size={32} className="animate-pulse" />
                      </div>
                      
                      <h4 className="font-display text-2xl font-black text-gray-900 dark:text-white mb-2">
                        Message Transmitted!
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed max-w-xs mb-8">
                        Thank you for reaching out! Your message was sent successfully. I will get back to you as soon as possible.
                      </p>

                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="px-6 py-2.5 rounded-xl border border-gray-300 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900 font-bold text-xs transition-colors cursor-pointer select-none"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
