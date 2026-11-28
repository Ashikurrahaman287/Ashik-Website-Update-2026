import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

// Loader = 1400ms, hero fade-in = 500ms, buffer = 100ms → total 2000ms before counters start
const COUNTER_BASE_DELAY = 2000;

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

interface CounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  startAfter?: number; // ms from page mount
}

function AnimatedCounter({ end, prefix = '', suffix = '', duration = 2500, startAfter = COUNTER_BASE_DELAY }: CounterProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const rafRef = useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const t = setTimeout(() => { setCount(end); setDone(true); }, startAfter);
      return () => clearTimeout(t);
    }

    const waitTimer = setTimeout(() => {
      let startTime: number | null = null;

      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        const precision = Number.isInteger(end) ? 1 : 10;
        const value = Math.floor(easeInOutQuad(progress) * end * precision) / precision;
        setCount(value);
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setCount(end);
          setDone(true);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    }, startAfter);

    return () => {
      clearTimeout(waitTimer);
      cancelAnimationFrame(rafRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span className={done ? 'stat-glow' : ''}>
      {prefix}{count}{suffix}
    </span>
  );
}

const stats = [
  { value: 1.1, prefix: '$', suffix: 'M',   label: 'Venture Backing',          stagger: 0 },
  { value: 15,  prefix: '',  suffix: 'M+',  label: 'Active Users Served',      stagger: 200 },
  { value: 220, prefix: '',  suffix: 'K+',  label: 'Community Members',        stagger: 400 },
  { value: 27,  prefix: '',  suffix: '+',    label: 'Partnerships',             stagger: 600 },
  { value: 20,  prefix: '',  suffix: '+',    label: 'Blockchain Projects',      stagger: 800 },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90svh] flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6"
      data-testid="section-hero"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#FFFFFF] to-[#F8FAFC]" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-[#1E3A8A]/5 rounded-full blur-[80px] sm:blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-[#1E3A8A]/5 rounded-full blur-[60px] sm:blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Name & title */}
        <motion.div
          className="text-center mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#0F172A] tracking-tight leading-tight mb-3 sm:mb-4"
            style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}
            data-testid="text-hero-title"
          >
            Ashikur Rahaman
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-[#1E3A8A] mb-1.5 sm:mb-2">
            System Architect & Business Executive
          </p>
          <p className="text-sm sm:text-base md:text-lg text-[#475569] font-medium">
            Architecture, operations, and product development
          </p>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          className="text-sm sm:text-base md:text-lg text-[#475569] text-center max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          data-testid="text-hero-subtitle"
        >
          Designing reliable systems and leading business execution across technology and blockchain.
          Bringing strategic thinking, operational leadership, and product delivery together.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            size="lg"
            className="w-full sm:w-auto bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-[#F8FAFC] font-semibold text-sm sm:text-base px-6 sm:px-8 hover:scale-[1.02] transition-all shadow-lg shadow-[#1E3A8A]/20"
            onClick={() => scrollToSection('#contact')}
            data-testid="button-contact"
          >
            Hire Me 
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-[#E2E8F0] text-[#0F172A] hover:border-[#1E3A8A]/40 hover:bg-[#1E3A8A]/5 text-sm sm:text-base px-6 sm:px-8 hover:scale-[1.02] transition-all"
            onClick={() => scrollToSection('#ventures')}
            data-testid="button-view-projects"
          >
            View Projects
          </Button>
        </motion.div>

        {/* Power Stats */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center min-h-24 p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm transition-colors group last:col-span-2 last:w-1/2 last:justify-self-center sm:last:col-span-1 sm:last:w-full"
              whileHover={{ borderColor: 'rgba(30,58,138,0.35)', boxShadow: '0 0 18px rgba(30,58,138,0.10)' }}
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#1E3A8A] mb-0.5 sm:mb-1 tabular-nums group-hover:text-[#0F172A] transition-colors"
                style={{ letterSpacing: '-0.02em' }}
              >
                <AnimatedCounter
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  startAfter={COUNTER_BASE_DELAY + stat.stagger}
                />
              </div>
              <div className="text-[10px] sm:text-xs text-[#475569] font-medium leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes statGlow {
          0%   { text-shadow: none; }
          40%  { text-shadow: 0 0 16px rgba(30,58,138,0.85); }
          100% { text-shadow: none; }
        }
        .stat-glow { animation: statGlow 1s ease-out forwards; }
      `}</style>
    </section>
  );
}
