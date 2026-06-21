import { Coffee, Heart } from 'lucide-react';
import { socialLinks, branches } from '@/data/social';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export default function Footer() {
  const nav = (href: string) => {
    if (!href?.startsWith('#')) return;
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full relative">
      {/* Wave separator */}
      <div className="relative">
        <svg className="w-full h-[60px] md:h-[80px] block" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C240,70 480,10 720,40 C960,70 1200,10 1440,40 L1440,80 L0,80 Z" fill="#5A3A2B" />
        </svg>
        <div className="absolute left-1/2 -translate-x-1/2 top-[45%] -translate-y-1/2">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#FAF8F4] flex items-center justify-center shadow-lg border-2 border-[#5A3A2B]">
            <Coffee size={22} className="text-[#5A3A2B]" />
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="bg-[#5A3A2B] pt-10 pb-8">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Main grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3 mb-4">
                <img src="/assets/kozi-logo.png" alt="KOZI Coffee" className="h-14 w-auto" />
              </div>
              <p className="font-inter text-white/50 text-sm leading-relaxed max-w-[280px] mb-5">
                Coffee, Comfort, and Good Company. We Care About Coffee And Everything Else.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:bg-white hover:text-[#5A3A2B] hover:border-white transition-all duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2 md:col-start-6">
              <h4 className="font-nunito font-bold text-white/30 text-[10px] mb-5 uppercase tracking-[0.2em]">
                Quick Links
              </h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        nav(l.href);
                      }}
                      className="font-inter text-white/60 text-sm hover:text-[#D84A3A] transition-colors duration-200"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Branches */}
            <div className="md:col-span-3">
              <h4 className="font-nunito font-bold text-white/30 text-[10px] mb-5 uppercase tracking-[0.2em]">
                Our Branches
              </h4>
              <ul className="flex flex-col gap-2.5">
                {branches.slice(0, 5).map((b) => (
                  <li key={b.name} className="flex items-center gap-2">
                    {b.isHQ && (
                      <span className="shrink-0 px-1.5 py-0.5 bg-[#D84A3A]/20 text-[#D84A3A] rounded font-nunito font-bold text-[8px] uppercase">
                        HQ
                      </span>
                    )}
                    {b.maps ? (
                      <a
                        href={b.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-inter text-white/55 text-sm hover:text-[#D84A3A] transition-colors"
                      >
                        {b.name.replace('KOZI Coffee ', '')}
                      </a>
                    ) : (
                      <span className="font-inter text-white/55 text-sm">
                        {b.name.replace('KOZI Coffee ', '')}
                      </span>
                    )}
                  </li>
                ))}
                <li className="font-inter text-white/35 text-xs pt-1">
                  + {branches.length - 5} more branches
                </li>
              </ul>
            </div>
          </div>

          {/* Contact bar */}
          <div className="border-t border-white/8 pt-5 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-white/50 text-sm font-inter">
              <span>Jl. Dipati Ukur No.108, Bandung</span>
              <span className="hidden sm:inline">&middot;</span>
              <span>+62 811-2345-6789</span>
              <span className="hidden sm:inline">&middot;</span>
              <a href="https://wa.me/6281123456789" target="_blank" rel="noopener noreferrer" className="text-[#D84A3A] hover:underline font-nunito font-bold">
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-inter text-white/25 text-[11px]">
              &copy; 2024 KOZI Coffee Company. All rights reserved.
            </p>
            <p className="font-inter text-white/25 text-[11px] flex items-center gap-1">
              Made with <Heart size={9} className="text-[#D84A3A] fill-[#D84A3A]" /> in Bandung
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
