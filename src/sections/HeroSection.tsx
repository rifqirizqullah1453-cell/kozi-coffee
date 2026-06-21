import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Star, MapPin, Coffee } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Sakura, Enso, Sensu, JKey } from '@/components/JapaneseMotifs';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3, defaults: { ease: 'power3.out' } });

      tl.from('.h-badge', { opacity: 0, y: 20, duration: 0.6 })
        .from('.h-title', { opacity: 0, y: 50, duration: 1 }, 0.1)
        .from('.h-sub', { opacity: 0, y: 20, duration: 0.7 }, 0.35)
        .from('.h-btns', { opacity: 0, y: 15, duration: 0.5 }, 0.5)
        .from('.h-stats', { opacity: 0, duration: 0.4 }, 0.65);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100dvh] w-full bg-[#FAF8F4] flex items-center justify-center overflow-hidden"
    >
      <JKey />
      <Enso s={110} t="6%" r="2%" c="#D84A3A" d={5.2} />
      <Sakura s={24} t="16%" l="2%" c="#D84A3A" rot={-15} d={6.7} />
      <Sensu s={48} b="12%" r="3%" c="#5A3A2B" rot={20} d={7.3} />
      <Sakura s={18} b="8%" l="4%" c="#D4A017" rot={35} d={8.5} />
      <DecoKeyframes />
      <Ring size={180} top="10%" right="-5%" opacity={0.06} />
      <Ring size={90} bottom="12%" left="-3%" color="#5A3A2B" opacity={0.05} />
      <CoffeeBeanSVG size={26} top="18%" right="12%" rotate={45} />
      <CoffeeBeanSVG size={20} bottom="22%" left="10%" color="#5A3A2B" opacity={0.06} rotate={-30} />
      <GradientBlob top="-10%" right="-10%" size={380} opacity={0.03} />
      <GradientBlob bottom="-15%" left="-10%" size={300} color="#D4A017" opacity={0.025} />

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.01]"
        style={{
          backgroundImage: 'radial-gradient(circle, #5A3A2B 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Soft decorative circles */}
      <div className="absolute top-16 left-10 w-40 h-40 border border-[#E8DCCB]/15 rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-8 w-24 h-24 border border-[#E8DCCB]/10 rounded-full pointer-events-none" />

      {/* Corner accents */}
      <div className="absolute top-24 left-8 md:left-16 w-10 h-10 border-l border-t border-[#E8DCCB]/20 rounded-tl-sm pointer-events-none" />
      <div className="absolute bottom-24 right-8 md:right-16 w-10 h-10 border-r border-b border-[#E8DCCB]/20 rounded-br-sm pointer-events-none" />

      {/* KOZI Red decorative elements */}

      {/* Main content */}
      <div className="relative z-10 max-w-[680px] mx-auto px-6 text-center pt-20 pb-20">
        {/* Badge */}
        <div className="h-badge mb-5">
          <span className="inline-flex items-center gap-1.5 text-[#A89E98] font-nunito font-bold text-[10px] tracking-[0.15em] uppercase">
            <Coffee size={10} /> KOZI Coffee Dipatiukur &middot; Since 2015
          </span>
        </div>

        {/* Main Heading */}
        <h1
          className="h-title font-fredoka font-semibold text-[#5A3A2B] leading-[1.06] mb-6 text-[clamp(2rem,8vw,5rem)]"
        >
          We Care About
          <br />
          <span className="text-[#D84A3A]">Coffee</span> And
          <br />
          Everything Else
        </h1>

        {/* Yellow underline — separate SVG */}
        <div className="h-title mb-8 flex justify-center">
          <svg
            width="180"
            height="8"
            viewBox="0 0 200 8"
            fill="none"
            className="max-w-[160px] md:max-w-[200px]"
          >
            <path
              d="M2 6C50 1 150 1 198 6"
              stroke="#D4A017"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Subtitle */}
        <p className="h-sub font-inter text-[#7A6B63] text-[15px] leading-relaxed max-w-[400px] mx-auto mb-8">
          Specialty coffee & Japanese comfort food. 8 cabang di Indonesia.
        </p>

        {/* CTA Buttons */}
        <div className="h-btns flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <MagneticButton
            onClick={() =>
              document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#D84A3A] text-white font-nunito font-bold text-[13px] rounded-full shadow-lg hover:bg-[#C04335] transition-all duration-300"
          >
            <Coffee size={15} />
            Explore Menu
          </MagneticButton>
          <MagneticButton
            onClick={() =>
              document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#5A3A2B] font-nunito font-bold text-[13px] rounded-full border border-[#E8DCCB] hover:border-[#D84A3A] hover:text-[#D84A3A] transition-all duration-300"
          >
            <MapPin size={15} />
            Visit Us
          </MagneticButton>
        </div>

        {/* Coffee steam decorations */}

        {/* Stats */}
        <div className="h-stats flex items-center justify-center gap-5 text-[#5A3A2B]">
          <span className="flex items-center gap-1.5 font-nunito font-bold text-[13px]">
            <Star size={13} className="fill-[#E29B5B] text-[#E29B5B]" /> 4.7
          </span>
          <span className="w-px h-3 bg-[#E8DCCB]" />
          <span className="font-nunito font-bold text-[13px]">497 Reviews</span>
          <span className="w-px h-3 bg-[#E8DCCB]" />
          <span className="font-nunito font-bold text-[13px]">8 Cabang</span>
        </div>
      </div>
    </section>
  );
}
