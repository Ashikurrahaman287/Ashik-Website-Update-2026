import { Card } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';
import { 
  SiPython, 
  SiJavascript, 
  SiGo, 
  SiSolidity,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiAmazon,
  SiDocker,
  SiGraphql,
  SiPostgresql,
  SiNotion,
  SiJira,
  SiSlack,
  SiSalesforce,
  SiHubspot,
  SiAsana,
} from 'react-icons/si';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  {
    title: 'Core Business Skills',
    icon: Briefcase,
    skills: [
      { name: 'Notion', icon: SiNotion },
      { name: 'Jira', icon: SiJira },
      { name: 'Slack', icon: SiSlack },
      { name: 'Salesforce', icon: SiSalesforce },
      { name: 'HubSpot', icon: SiHubspot },
      { name: 'Asana', icon: SiAsana },
    ],
  },
  {
    title: 'Programming Languages',
    icon: SiJavascript,
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'SQL', icon: SiPostgresql },
      { name: 'Golang', icon: SiGo },
      { name: 'Solidity', icon: SiSolidity },
    ],
  },
  {
    title: 'Blockchain & Backend',
    icon: SiNodedotjs,
    skills: [
      { name: 'Web3.js', icon: SiJavascript },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Solidity', icon: SiSolidity },
      { name: 'Smart Contracts', icon: null },
      { name: 'DeFi Protocols', icon: null },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: SiDocker,
    skills: [
      { name: 'Git & GitHub', icon: SiGithub },
      { name: 'Google Cloud', icon: SiGooglecloud },
      { name: 'AWS', icon: SiAmazon },
      { name: 'Docker', icon: SiDocker },
      { name: 'REST APIs', icon: null },
      { name: 'GraphQL', icon: SiGraphql },
    ],
  },
];

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 bg-[#F8FAFC]" data-testid="section-skills" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-[#0F172A] mb-4">
          Core Competencies
        </h2>
        
        <div className="h-0.5 w-16 bg-[#1E3A8A] mx-auto mb-10 sm:mb-12 rounded-full" />

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={shouldReduceMotion ? { opacity: 1, x: 0 } : (isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 })}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                whileHover={shouldReduceMotion ? {} : { y: -8, scale: 1.02, transition: { duration: 0.2 } }}
              >
                <Card
                  className="p-5 sm:p-6 lg:p-7 bg-white border-[#E2E8F0] shadow-sm group h-full"
                  data-testid={`card-skill-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] transition-all">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div
                          key={skillIndex}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]"
                          data-testid={`badge-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {SkillIcon && <SkillIcon className="w-5 h-5 text-primary" />}
                          <span className="text-sm font-medium">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
