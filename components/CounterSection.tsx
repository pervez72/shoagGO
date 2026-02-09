
import React, { useState, useEffect, useRef } from 'react';

interface StatItemProps {
  label: string;
  sublabel: string;
  target: number;
  suffix: string;
  delay: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, sublabel, target, suffix, delay }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000; // 2 seconds
          const increment = target / (duration / 16); // 60fps
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: delay }}>
      <span className="text-[10px] uppercase tracking-[0.4em] font-black text-white/20 block mb-4">{label}</span>
      <div className="text-4xl md:text-7xl font-display font-black tracking-tighter flex items-baseline">
        {count}{suffix}
      </div>
      <span className="text-xs text-white/40 uppercase tracking-widest mt-2 block">{sublabel}</span>
    </div>
  );
};

const CounterSection: React.FC = () => {
  return (
    <section className="bg-black py-40 border-t border-white/05 overflow-hidden">
      <div className="px-6 md:px-12 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
          <StatItem label="Experience" sublabel="Years of Craft" target={8} suffix="+" delay="0s" />
          <StatItem label="Reach" sublabel="Views Generated" target={500} suffix="M+" delay="0.1s" />
          <StatItem label="Recognition" sublabel="Industry Awards" target={12} suffix="+" delay="0.2s" />
          <StatItem label="Scale" sublabel="Global Brands" target={60} suffix="+" delay="0.3s" />
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
