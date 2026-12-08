import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    company: 'SpudBlocks',
    role: 'CEO',
    period: '2018 – Present',
    tag: 'Current',
    color: '#1E3A8A',
    achievements: [
      'Leads business direction and delivery of blockchain and cryptocurrency solutions.',
      'Maintain Day to Day Operation,Handeling team.',
         'Managed outreach to new blockchain startups',
      'Conducted market research to identify potential Clients',
      'Generated new business opportunities and partnership leads in the Web3 ecosystem',
    
    ],
  },
  {
    company: 'AscendEx Exchange',
    role: 'Business Executive',
    period: 'Aug 2025 – Aug 2026',
    tag: 'Exchange',
    color: '#1E3A8A',
    achievements: [
      'Developed strategic partnerships with crypto projects for exchange listings',
      'Managed outreach to new blockchain startups and token teams',
      'Conducted market research to identify potential listing candidates',
      'Generated new business opportunities and partnership leads in the Web3 ecosystem',
    ],
  },
  {
    company: 'Tapbit Exchange',
    role: 'Community & Business Development Manager',
    period: 'Jun 2023 – Aug 2025',
    tag: 'Exchange',
    color: '#1E3A8A',
    achievements: [
      'Managed global crypto communities with 220K+ users across Telegram, Discord, and Twitter',
      'Built strategic partnerships with blockchain founders, contributing to listing pipeline growth',
      'Organized marketing campaigns and listing promotions for upcoming projects',
      'Supported token listing negotiations and project onboarding',
    ],
  },
  {
    company: 'Hotbit Exchange',
    role: 'Customer Support Manager',
    period: 'Apr 2019 – May 2023',
    tag: 'Exchange',
    color: '#1E3A8A',
    achievements: [
      'Led customer support operations for global crypto exchange users',
      'Resolved complex trading, deposit, and withdrawal issues',
      'Managed support team workflows and response efficiency',
      'Maintained high customer satisfaction through fast issue resolution',
    ],
  },
  {
    company: 'AGT Venture',
    role: 'Board Member',
    period: '2022 – Present',
    tag: 'Board',
    color: '#1E3A8A',
    achievements: [
      'Serving on the board of AGT — Ash Group of Technology, backed by $115.1M from Zhou Group',
      'Advising on strategic direction, technology partnerships, and investment decisions',
      'Supporting cross-sector technology innovation and governance',
    ],
  },
];

const tagColors: Record<string, string> = {
  Current: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/20',
  Exchange: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/20',
  Board: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/20',
};

function TimelineItem({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className="relative pl-7 sm:pl-8 pb-8 sm:pb-10 last:pb-0"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      data-testid={`timeline-item-${index}`}
    >
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-1 w-3 h-3 rounded-full border-2 border-[#F8FAFC]"
        style={{ backgroundColor: exp.color, boxShadow: `0 0 8px ${exp.color}40` }}
      />
      {/* Timeline line */}
      {index < experiences.length - 1 && (
        <div className="absolute left-[5px] top-5 bottom-0 w-px bg-[#E2E8F0]" />
      )}

      <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm hover:border-[#1E3A8A]/25 hover:shadow-md transition-all group">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-[#0F172A] mb-0.5">{exp.company}</h3>
            <p className="text-sm font-semibold" style={{ color: exp.color }}>{exp.role}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${tagColors[exp.tag]}`}>
              {exp.tag}
            </span>
            <span className="text-xs text-[#475569] bg-[#E2E8F0] px-3 py-1 rounded-full">
              {exp.period}
            </span>
          </div>
        </div>

        <ul className="space-y-1.5">
          {exp.achievements.map((item, i) => (
            <li key={i} className="flex gap-2 items-start">
              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
              <span className="text-sm text-[#475569]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function ExperienceTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6" data-testid="section-experience">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-10 sm:mb-12"
          ref={ref}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#1E3A8A] text-sm font-semibold uppercase tracking-widest mb-3">Career</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4" style={{ letterSpacing: '-0.02em' }}>
            Track Record
          </h2>
          <div className="w-16 h-0.5 bg-[#1E3A8A] mx-auto mb-4" />
          <p className="text-[#475569] text-lg max-w-2xl mx-auto">
            7+ years of progressive leadership across top-tier exchanges, founding ventures, and advisory roles.
          </p>
        </motion.div>

        <div>
          {experiences.map((exp, index) => (
            <TimelineItem key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
