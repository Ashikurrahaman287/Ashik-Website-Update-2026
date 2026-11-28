import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Coins, Code2, Users } from 'lucide-react';

const highlights = [
  { icon: Building2, label: 'Expertise', value: 'System Architect', color: 'text-[#00D4FF]' },
  { icon: Coins, label: 'Board Member', value: 'AGT Venture', color: 'text-[#6366F1]' },
  { icon: Code2, label: 'Full-Stack', value: 'Blockchain Engineer', color: 'text-[#22C55E]' },
  { icon: Users, label: 'Leadership', value: 'Business Executive', color: 'text-[#00D4FF]' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-24 px-6 bg-[#111827]/50" data-testid="section-about" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#00D4FF] text-sm font-semibold uppercase tracking-widest mb-3">About</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
            System Architect & Business Executive
          </h2>
          <div className="w-16 h-0.5 bg-[#00D4FF] mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="grid sm:grid-cols-2 gap-4 text-center"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#0A0F1C] border border-[#1F2937] hover:border-[#00D4FF]/30 transition-all group flex flex-col items-center"
                  data-testid={`card-about-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`mb-3 ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-[#64748B] text-xs font-medium uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-white font-semibold text-sm">{item.value}</p>
                </div>
              );
            })}

            <div className="sm:col-span-2 p-6 rounded-2xl bg-gradient-to-r from-[#00D4FF]/10 to-[#6366F1]/10 border border-[#00D4FF]/20 text-center">
              <p className="text-[#64748B] text-xs font-medium uppercase tracking-wider mb-2">Contact</p>
              <a
                href="mailto:Ashik@SpudBlocks.com"
                className="text-[#00D4FF] font-semibold text-lg hover:underline"
                data-testid="link-about-email"
              >
               ceo@spudblocks.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
