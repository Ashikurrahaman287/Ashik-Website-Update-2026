import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Lightbulb,
  BarChart3,
  Users,
  Code2,
  Handshake,
  Landmark,
} from 'lucide-react';

const services = [
  {
    icon: Lightbulb,
    title: 'System Architect',
    description:
      'Designing clear, resilient system architectures that connect business goals, technology, and people.',
    tags: ['Systems Thinking', 'Architecture', 'Strategy'],
    accent: '#1E3A8A',
  },
  {
    icon: BarChart3,
    title: 'Business Executive',
    description:
      'Turning strategic priorities into measurable outcomes through leadership, planning, and sound decisions.',
    tags: ['Leadership', 'Business Strategy', 'Growth'],
    accent: '#1E3A8A',
  },
  {
    icon: Users,
    title: 'Operations',
    description:
      'Building dependable operating rhythms, teams, and processes that support consistent delivery at scale.',
    tags: ['Process Design', 'Team Leadership', 'Execution'],
    accent: '#1E3A8A',
  },
  {
    icon: Code2,
    title: 'Product Development',
    description:
      'Guiding products from opportunity discovery through architecture, development, and continuous improvement.',
    tags: ['Product Strategy', 'Development', 'Delivery'],
    accent: '#1E3A8A',
  },
  {
    icon: Handshake,
    title: 'Strategic Partnerships',
    description:
      'Structuring high-value alliances and institutional ecosystems that accelerate distribution and market reach.',
    tags: ['Alliances', 'Ecosystem Growth', 'Negotiation'],
    accent: '#1E3A8A',
  },
  {
    icon: Landmark,
    title: 'Venture & Advisory',
    description:
      'Guiding founders and leadership teams on capital readiness, governance, and long-term scaling decisions.',
    tags: ['Venture Strategy', 'Governance', 'Advisory'],
    accent: '#1E3A8A',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6" data-testid="section-services" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-12"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#1E3A8A] text-sm font-semibold uppercase tracking-widest mb-3">
            How I Can Help
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4"
            style={{ letterSpacing: '-0.02em' }}
          >
            Services & Expertise
          </h2>
          <div className="w-16 h-0.5 bg-[#1E3A8A] mx-auto mb-4" />
          <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto">
            Focused expertise for building strong systems, effective teams, and successful products.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.08 }}
                data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="group h-full p-5 sm:p-6 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm hover:border-[#1E3A8A]/25 hover:shadow-md transition-all duration-300 flex flex-col">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 flex-shrink-0 transition-colors duration-300"
                    style={{
                      backgroundColor: `${service.accent}12`,
                      border: `1px solid ${service.accent}25`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: service.accent }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-5 flex-1">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: `${service.accent}10`,
                          color: service.accent,
                          border: `1px solid ${service.accent}20`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                    style={{ backgroundColor: service.accent, opacity: 0.3 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA row */}
        <motion.div
          className="mt-10 sm:mt-12 text-center"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className="text-[#475569] text-sm mb-4">
            Need a clear plan and strong execution for your next challenge?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 text-[#1E3A8A] text-sm font-semibold hover:bg-[#1E3A8A]/15 transition-all"
            data-testid="link-services-contact"
          >
            Get in Touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
