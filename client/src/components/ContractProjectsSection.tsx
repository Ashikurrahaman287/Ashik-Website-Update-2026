import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Card } from '@/components/ui/card';

const contractProjects = [
  {
    name: 'Copx AI',
    role: 'Web Developer & Data Analyst',
    description:
      'AI-powered crypto trading platform combining predictive analytics, real-time exchange data, and DAO governance.',
  },
  {
    name: 'MEXC Exchange',
    role: 'Price Bot Developer',
    description:
      'Global cryptocurrency exchange for spot and futures trading, known for broad token selection and early project listings.',
  },
  {
    name: 'Goose Finance',
    role: 'Web Developer',
    description:
      'Binance Smart Chain DeFi application focused on yield farming and its Golden Egg token.',
  },
  {
    name: 'ERA7',
    role: 'Project Manager',
    description:
      'Anime-style blockchain trading card game combining NFT collection, PvP/PvE battles, and play-to-earn rewards.',
  },
  {
    name: 'Kesef Finance',
    role: 'Web Developer',
    description:
      'Ethereum-based cross-chain DeFi ecosystem for yield farming, staking, liquidity, trading, and payments.',
  },
  {
    name: 'Joker Manor',
    role: 'dAPP Developer',
    description:
      'GameFi aggregator and launchpad combining NFT rewards with liquidity mining and yield farming.',
  },
  {
    name: 'Coinverse',
    role: 'Web Developer',
    description:
      'Web3 creator platform with Social CRM tools to help communities turn followers into clients.',
  },
  {
    name: 'PlutusFi',
    role: 'Operation Manager & dApp Developer',
    description:
      'SocialFi trading platform offering trading bots, social tools, and market sentiment analysis for crypto communities.',
  },
];

function ProjectCard({ project, index }: { project: typeof contractProjects[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={cardRef}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={shouldReduceMotion ? { opacity: 1 } : (isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 })}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className="p-5 sm:p-6 bg-white border-[#E2E8F0] shadow-sm hover:shadow-md group overflow-hidden relative h-full transition-shadow"
        data-testid={`card-project-${project.name.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary to-chart-2 opacity-10 rounded-full blur-3xl" />

        <div className="relative">
          <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] mb-2">{project.name}</h3>

          <div className="mb-6">
            <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
              {project.role}
            </span>
          </div>

          <p className="text-[#475569] leading-relaxed text-sm">{project.description}</p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </Card>
    </motion.div>
  );
}

export default function ContractProjectsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contract-projects"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 bg-white"
      data-testid="section-contract-projects"
      ref={sectionRef}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-[#0F172A] mb-4"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : (isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 })}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6 }}
        >
          Contract Based Projects
        </motion.h2>

        <motion.div
          className="h-0.5 w-16 bg-[#1E3A8A] mx-auto mb-10 sm:mb-12 rounded-full"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          animate={shouldReduceMotion ? { scaleX: 1 } : (isInView ? { scaleX: 1 } : { scaleX: 0 })}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.2 }}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {contractProjects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
