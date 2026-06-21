import { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { useClickSound } from '@/hooks/useSound';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Hours', href: '#hours' },
  { label: 'Delivery', href: '#delivery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Careers', href: '#careers' },
  { label: 'Location', href: '#location' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const [pillPos, setPillPos] = useState<{ left: number; width: number } | null>(null);
  const activeRef = useRef('hero');
  const rafRef = useRef<number>(0);
  const linksWrapRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const { playClick } = useClickSound();

  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const measure = () => {
      const container = linksWrapRef.current;
      const link = linkRefs.current[active];
      if (!container || !link) { setPillPos(null); return; }
      const cRect = container.getBoundingClientRect();
      const lRect = link.getBoundingClientRect();
      setPillPos({
        left: lRect.left - cRect.left + container.scrollLeft,
        width: lRect.width,
      });
    };
    const timer = setTimeout(measure, 50);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(timer); window.removeEventListener('resize', measure); };
  }, [active]);

  useEffect(() => {
    const sectionIds = ['hero', 'menu', 'events', 'gallery', 'hours', 'delivery', 'reviews', 'faq', 'careers', 'location'];
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 50);
      if (sy < 80) {
        if (activeRef.current !== 'hero') setActive('hero');
        return;
      }
      const vh = window.innerHeight;
      const trigger = vh * 0.35;
      let bestId = '';
      let bestDist = Infinity;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const dist = el.getBoundingClientRect().top - trigger;
        if (dist <= 0 && Math.abs(dist) < bestDist) {
          bestDist = Math.abs(dist);
          bestId = id;
        }
      }
      if (!bestId) {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top > 0) { bestId = id; break; }
        }
      }
      if (bestId && bestId !== activeRef.current) setActive(bestId);
    };
    let ticking = false;
    const throttled = () => {
      if (!ticking) {
        ticking = true;
        rafRef.current = requestAnimationFrame(() => { onScroll(); ticking = false; });
      }
    };
    window.addEventListener('scroll', throttled, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', throttled); cancelAnimationFrame(rafRef.current); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNav = useCallback((href: string) => {
    playClick();
    setMobileOpen(false);
    if (!href?.startsWith('#')) return;
    const el = document.querySelector(href);
    if (!el) return;
    const delay = mobileOpen ? 120 : 10;
    window.setTimeout(() => { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, delay);
  }, [mobileOpen, playClick]);

  return (
    <>
      <nav className="fixed top-3 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-20px)] max-w-fit">
        <div className={`flex items-center gap-1 rounded-full px-2 py-1.5 border transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-2xl border-[#E8DCCB]/30 shadow-[0_4px_30px_rgba(90,58,43,0.08)]'
            : 'bg-white/70 backdrop-blur-md border-[#E8DCCB]/20 shadow-sm'
        }`}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNav('#hero'); }}
            className="shrink-0 flex items-center px-2.5 py-1.5 rounded-full hover:bg-[#F6F1EA]/50 transition-colors"
          >
            <img src="/assets/kozi-logo.png" alt="KOZI" className="h-6 md:h-7 w-auto" draggable={false} />
          </a>

          <div className="w-px h-5 bg-[#E8DCCB]/40 shrink-0" />

          {/* Desktop nav links with sliding pill */}
          <div ref={linksWrapRef} className="relative hidden lg:flex items-center">
            {pillPos && (
              <div
                className="absolute top-1/2 -translate-y-1/2 h-[calc(100%-6px)] bg-[#D84A3A] rounded-full pointer-events-none"
                style={{
                  left: pillPos.left,
                  width: pillPos.width,
                  transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            )}
            {navLinks.map((l) => {
              const id = l.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={l.label}
                  ref={(el) => { linkRefs.current[id] = el; }}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); handleNav(l.href); }}
                  className={`relative z-10 shrink-0 font-nunito font-bold text-[11px] tracking-wide px-3 py-2 rounded-full whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : scrolled
                        ? 'text-[#5A3A2B]/60 hover:text-[#5A3A2B]'
                        : 'text-[#5A3A2B]/70 hover:text-[#5A3A2B]'
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
          </div>

          <div className="w-px h-5 bg-[#E8DCCB]/40 hidden lg:block shrink-0" />

          {/* Order CTA - Desktop */}
          <MagneticButton
            onClick={() => window.open('https://linktr.ee/kozi.coffee', '_blank')}
            className="shrink-0 px-3 md:px-4 py-2 bg-[#D84A3A] text-white font-nunito font-bold text-[11px] rounded-full hover:bg-[#C04335] transition-colors shadow-sm whitespace-nowrap hidden sm:inline-flex"
          >
            Order
          </MagneticButton>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F6F1EA]/50 transition-colors shrink-0"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`fixed inset-0 z-[99] bg-[#FAF8F4] flex flex-col items-center justify-center transition-all duration-300 lg:hidden ${
        mobileOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
      }`}>
        <div className="flex flex-col items-center gap-1 w-full max-w-[280px]">
          {navLinks.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => { e.preventDefault(); handleNav(l.href); }}
              className={`w-full text-center py-3 font-fredoka font-semibold text-2xl transition-all duration-300 rounded-xl ${
                mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              } ${active === l.href.slice(1) ? 'text-[#D84A3A] bg-[#FDF0EF]' : 'text-[#5A3A2B]'}`}
              style={{ transitionDelay: mobileOpen ? `${i * 40 + 50}ms` : '0ms' }}
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className={`mt-6 transition-all duration-300 ${mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
          style={{ transitionDelay: mobileOpen ? '420ms' : '0ms' }}>
          <MagneticButton
            onClick={() => window.open('https://linktr.ee/kozi.coffee', '_blank')}
            className="px-8 py-3.5 bg-[#D84A3A] text-white font-nunito font-bold text-sm rounded-full"
          >
            Order Online
          </MagneticButton>
        </div>
      </div>
    </>
  );
}
