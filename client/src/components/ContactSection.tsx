import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Mail, Phone, Linkedin, Send } from 'lucide-react';
import { SiX, SiGithub } from 'react-icons/si';
import { Button } from '@/components/ui/button';

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ceo@spudblocks.com',
    href: 'mailto:ceo@spudblocks.com',
    testId: 'link-email',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+880 1619-617036',
    href: 'tel:+8801619617036',
    testId: 'link-phone',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'ashik-the-knight',
    href: 'https://linkedin.com/in/ashik-the-knight',
    testId: 'link-linkedin',
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 bg-white relative overflow-hidden" data-testid="section-contact" ref={ref}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1E3A8A]/4 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1E3A8A]/4 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-10 sm:mb-12"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#1E3A8A] text-sm font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4" style={{ letterSpacing: '-0.02em' }}>
            Let's Build What Comes Next
          </h2>
          <div className="w-16 h-0.5 bg-[#1E3A8A] mx-auto mb-4" />
          <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto">
            Bring clarity to complex challenges with system architecture, business leadership, operational focus, and thoughtful product development.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            className="space-y-4"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-[#0F172A] mb-6">Contact Information</h3>
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.testId}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E3A8A]/30 hover:shadow-sm transition-all group"
                  data-testid={contact.testId}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1E3A8A]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#1E3A8A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#475569] font-medium uppercase tracking-wider">{contact.label}</p>
                    <p className="text-[#0F172A] font-semibold text-sm">{contact.value}</p>
                  </div>
                </a>
              );
            })}

            {/* Social links */}
            <div className="pt-4">
              <p className="text-xs text-[#475569] font-medium uppercase tracking-wider mb-3">Social</p>
              <div className="flex gap-3">
                {[
                  { icon: SiX, href: 'https://x.com/Ashikur_Rhm', label: 'X' },
                  { icon: SiGithub, href: 'https://github.com/Ashikurrahaman287', label: 'GitHub' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center hover:border-[#1E3A8A]/30 hover:bg-[#1E3A8A]/5 transition-all"
                    aria-label={s.label}
                  >
                    <s.icon className="w-4 h-4 text-[#475569]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="p-5 sm:p-7 lg:p-8 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] h-full flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#1E3A8A] font-semibold uppercase tracking-widest mb-3">How I Add Value</p>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">Strategy through execution.</h3>
                <p className="text-[#475569] leading-relaxed mb-6">
                  Aligning people, processes, and technology to turn ambitious ideas into sustainable outcomes.
                </p>
                <ul className="space-y-2 mb-8">
                  {[
                    'System Architecture',
                    'Business Leadership',
                    'Operational Excellence',
                    'Product Development',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#475569]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-[#F8FAFC] font-semibold"
                asChild
              >
                <a href="mailto:ceo@spudblocks.com" data-testid="button-send-email">
                  <Send className="w-4 h-4 mr-2" />
                  Send a Message
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
