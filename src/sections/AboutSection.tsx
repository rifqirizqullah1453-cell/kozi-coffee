import { useEffect, useRef, useState } from 'react';
import { Coffee, Users, Clock, MapPin } from 'lucide-react';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Enso, Sakura, Temari, JKey } from '@/components/JapaneseMotifs';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isInView };
}

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / 1500, 1);
            setCount(Math.floor((1 - (1 - p) ** 3) * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { icon: Coffee, label: 'Menu Items', value: 120, suffix: '+' },
  { icon: Users, label: 'Happy Customers', value: 50000, suffix: '+' },
  { icon: Clock, label: 'Years', value: 9, suffix: '' },
  { icon: MapPin, label: 'Cabang', value: 8, suffix: '' },
];

export default function AboutSection() {
  const { ref: headerRef, isInView: headerVisible } = useInView(0.2);
  const { ref: cardsRef, isInView: cardsVisible } = useInView(0.1);

  return (
        <section id="about" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Enso s={90} t="6%" r="2%" c="#D84A3A" d={6.7} />
      <Temari s={40} b="12%" l="2%" c="#5A3A2B" rot={15} d={9.1} />
      <Sakura s={20} t="50%" l="3%" c="#D4A017" rot={-20} d={7.8} />
      <DecoKeyframes />
      <Ring size={200} top="5%" right="-5%" opacity={0.05} />
      <Ring size={120} bottom="8%" left="-4%" color="#5A3A2B" opacity={0.04} />
      <CoffeeBeanSVG size={24} top="15%" left="8%" rotate={35} />
      <CoffeeBeanSVG size={20} bottom="20%" right="10%" color="#5A3A2B" opacity={0.05} rotate={-20} />
      <GradientBlob top="30%" left="-12%" size={300} opacity={0.02} />
      {/* Background decorations */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div ref={headerRef} className="text-center mb-16">
          <span
            className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            About Us
          </span>
          <h2
            className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-5 transition-all duration-700 delay-100 ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            We Care About Coffee
            <br />
            <span className="text-[#D84A3A]">And Everything Else</span>
          </h2>
          <p
            className={`font-inter text-[#7A6B63] text-base md:text-lg max-w-[560px] mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            KOZI Coffee started in 2015 as a cozy coffee shop in Bandung. 
            Now with 8 branches across Indonesia, we bring specialty coffee 
            and Japanese comfort food to every corner.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`group bg-[#FAF8F4] rounded-2xl p-6 md:p-8 text-center border border-[#E8DCCB]/20 hover:border-[#D84A3A]/15 hover:shadow-lg transition-all duration-500 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: cardsVisible ? `${i * 100}ms` : '0ms' }}
            >
              <div className="w-11 h-11 mx-auto mb-3 rounded-xl bg-white flex items-center justify-center group-hover:bg-[#D84A3A]/10 transition-colors">
                <s.icon size={20} className="text-[#D84A3A]" />
              </div>
              <div className="font-fredoka font-semibold text-xl md:text-2xl text-[#5A3A2B] mb-0.5">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <p className="font-inter text-[#7A6B63] text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
