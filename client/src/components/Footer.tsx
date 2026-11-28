import { Linkedin } from 'lucide-react';
import { SiX, SiGithub, SiFacebook, SiSubstack } from 'react-icons/si';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Expertise', href: '#services' },
  { label: 'Competencies', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: SiX, href: 'https://x.com/Ashikur_Rhm', label: 'X (Twitter)' },
  { icon: SiGithub, href: 'https://github.com/Ashikurrahaman287', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/ashik-the-knight', label: 'LinkedIn' },
  { icon: SiFacebook, href: 'https://www.facebook.com/Spudblocks', label: 'Facebook' },
  { icon: SiSubstack, href: 'https://ashblog.substack.com/', label: 'Substack' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="pt-12 sm:pt-14 pb-8 px-4 sm:px-6 border-t border-[#E2E8F0] bg-[#F8FAFC]" data-testid="footer-main">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr] mb-10 sm:mb-12">
          {/* Brand */}
          <div className="max-w-md">
            <p className="text-xl font-bold text-[#0F172A] mb-3">
              Ashikur <span className="text-[#1E3A8A]">Rahaman</span>
            </p>
            <p className="text-sm text-[#1E3A8A] font-medium mb-3">
              System Architect <span className="text-[#475569] px-1">·</span> Business Executive
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              Connecting strategy, operations, and product development to build organizations and systems that last.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs text-[#475569] font-semibold uppercase tracking-widest mb-3">Navigation</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#475569] hover:text-[#0F172A] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs text-[#475569] font-semibold uppercase tracking-widest mb-3">Connect</p>
            <div className="flex gap-2 flex-wrap">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center hover:border-[#1E3A8A]/30 hover:bg-[#1E3A8A]/5 transition-all"
                  aria-label={s.label}
                  data-testid={`link-footer-${s.label.toLowerCase().split(' ')[0]}`}
                >
                  <s.icon className="w-4 h-4 text-[#475569]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-[#475569]">
            © 2018–2026 Ashikur Rahaman. All Rights Reserved.
          </p>
          <p className="text-xs text-[#475569] uppercase tracking-wider">
            Architecture <span className="px-1 text-[#1E3A8A]">·</span> Operations <span className="px-1 text-[#1E3A8A]">·</span> Product
          </p>
        </div>
      </div>
    </footer>
  );
}
