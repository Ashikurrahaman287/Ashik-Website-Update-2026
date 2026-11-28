import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import spudBlocksLogo from '@assets/Spud Blocks Only Logo Color Full_1762234458919.png';
import agtLogo from '@assets/487989397_122221850360195791_7773183041984101712_n_1762234357260.jpg';

const ventures = [
  {
    name: 'SpudBlocks',
    role: 'CEO',
    period: '2018 – Present',
    tag: 'Active',
    description:
      'SpudBlocks is a dynamic team of tech enthusiasts and seasoned professionals specializing in the blockchain and cryptocurrency sectors. Our mission is to facilitate the advancement of businesses, irrespective of their scale, by leveraging the potential of the Web3 landscape. By harnessing pioneering strategies and state-of-the-art technology, we are committed to delivering unparalleled solutions that empower our clients to surpass their objectives and foster continuous development.',
    logo: spudBlocksLogo,
    accent: '#1E3A8A',
  },
  {
    name: 'AGT Venture',
    role: 'Board Member',
    period: '2022 – Present',
    tag: 'Board',
    description:
      'Ash Group of Technology (AGT) is a forward-thinking and diversified joint venture, uniting a wide range of technology-driven businesses under one visionary umbrella. AGT is committed to innovation, collaboration, and excellence across multiple sectors of the tech industry, driving impactful solutions and shaping the future through cutting-edge advancements. Backed by $115.1M investment via Zhou Group.',
    logo: agtLogo,
    accent: '#1E3A8A',
  },
];

const tagColors: Record<string, string> = {
  Active: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/20',
  Board: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/20',
};

function VentureCard({ venture, index }: { venture: typeof ventures[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={cardRef}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.1 }}
      data-testid={`card-venture-${venture.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#1E3A8A]/20 transition-all group h-full"
        style={{ '--venture-accent': venture.accent } as React.CSSProperties}
      >
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center p-2 flex-shrink-0 overflow-hidden">
            <img
              src={venture.logo}
              alt={`${venture.name} logo`}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">{venture.name}</h3>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${tagColors[venture.tag]}`}>
                {venture.tag}
              </span>
            </div>
            <p className="text-sm font-semibold" style={{ color: venture.accent }}>{venture.role}</p>
            <p className="text-xs text-[#475569] mt-0.5">{venture.period}</p>
          </div>
        </div>

        <p className="text-sm text-[#475569] leading-relaxed">{venture.description}</p>

        <div
          className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
          style={{ backgroundColor: venture.accent, opacity: 0.4 }}
        />
      </div>
    </motion.div>
  );
}

export default function VenturesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="ventures" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFFFF]/50" data-testid="section-ventures" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6 }}
        >
          <p className="text-[#1E3A8A] text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-4" style={{ letterSpacing: '-0.02em' }}>
            Leadership & Ventures
          </h2>
          <div className="w-16 h-0.5 bg-[#1E3A8A] mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {ventures.map((venture, index) => (
            <VentureCard key={index} venture={venture} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
