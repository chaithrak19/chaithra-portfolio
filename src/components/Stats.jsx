import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, FolderGit2, CreditCard, ShieldCheck } from 'lucide-react';

function Counter({ targetValue, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(targetValue, 10);
    if (isNaN(end)) return;
    
    const startTime = performance.now();

    const animateCount = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Ease out quad formula
      const easedProgress = progress * (2 - progress);
      
      const currentValue = Math.floor(easedProgress * end);
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, targetValue, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  const statsList = [
    {
      icon: <Briefcase className="text-purple-500" size={24} />,
      value: '3',
      suffix: '+',
      label: 'Years Experience',
      desc: 'Professional Full Stack dev'
    },
    {
      icon: <FolderGit2 className="text-cyan-500" size={24} />,
      value: '6',
      suffix: '+',
      label: 'Production Projects',
      desc: 'SaaS & enterprise solutions'
    },
    {
      icon: <CreditCard className="text-pink-500" size={24} />,
      value: '3',
      suffix: '',
      label: 'Payment Gateways',
      desc: 'Stripe, Razorpay & more'
    },
    {
      icon: <ShieldCheck className="text-indigo-500" size={24} />,
      value: '5',
      suffix: '+',
      label: 'RBAC Systems Built',
      desc: 'Secure dashboard controls'
    }
  ];

  return (
    <section id="stats" className="py-16 px-6 lg:px-12 relative overflow-hidden bg-gray-50/50 dark:bg-dark-bg/30">
      <div className="max-w-6xl mx-auto z-10 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {statsList.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel border border-light-border dark:border-dark-border rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center group hover:scale-[1.03] hover:border-brand-primary/30 transition-all duration-300 select-none"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                {stat.icon}
              </div>

              {/* Animated number */}
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-2 flex items-center justify-center">
                <Counter targetValue={stat.value} />
                <span className="text-brand-primary">{stat.suffix}</span>
              </h3>

              {/* Label and Subtext */}
              <h4 className="font-display text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200 mb-1 leading-snug">
                {stat.label}
              </h4>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
