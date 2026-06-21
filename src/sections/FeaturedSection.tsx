import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { featuredItems } from '@/data/menu';
import { DecoKeyframes, Ring, GradientBlob, CoffeeBeanSVG } from '@/components/Decorations';
import { Sakura, Mizu, Tsuru, JKey } from '@/components/JapaneseMotifs';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); observer.unobserve(el); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isInView };
}

export default function FeaturedSection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
    <section id="featured" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Sakura s={20} t="6%" r="3%" c="#D84A3A" rot={18} d={5.8} />
      <Mizu s={36} b="10%" l="2%" c="#5A3A2B" rot={12} d={7.3} />
      <Tsuru s={48} t="55%" r="2%" c="#D84A3A" rot={-10} d={8.1} />
      <DecoKeyframes />
      <Ring size={180} top="-5%" right="-4%" opacity={0.05} />
      <Ring size={100} bottom="8%" left="-4%" color="#5A3A2B" opacity={0.04} />
      <GradientBlob top="50%" right="-15%" size={320} opacity={0.02} />
      <CoffeeBeanSVG size={24} top="12%" left="5%" rotate={40} />
      <CoffeeBeanSVG size={18} bottom="18%" right="8%" color="#5A3A2B" opacity={0.05} rotate={-30} />
      {/* Background decorations */}

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12">
        <div ref={hRef} className="text-center mb-14">
          <span className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Chef&apos;s Pick</span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Featured Menu</h2>
          <p className={`font-inter text-[#7A6B63] text-sm max-w-[400px] mx-auto transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Our most loved items, carefully crafted for you.</p>
        </div>

        <div ref={cRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item, i) => (
            <div key={i} className={`group transition-all duration-600 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: cV ? `${i * 100}ms` : '0ms' }}>
              {/* Polaroid frame */}
              <div className="bg-white p-3 pb-6 rounded-xl shadow-md border border-[#E8DCCB]/30 group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-400"
                style={{ transform: i % 2 === 0 ? 'rotate(-1.5deg)' : 'rotate(1.5deg)' }}>
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  {/* Sticker tag */}
                  <span className="absolute top-2 left-2 px-2 py-1 bg-[#D84A3A] text-white font-nunito font-bold text-[9px] rounded-md uppercase shadow-sm"
                    style={item.tag === 'Popular' ? { backgroundColor: '#1A2B5E' } : item.tag === 'Favorite' ? { backgroundColor: '#D4A017' } : undefined}>
                    {item.tag}
                  </span>
                  <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-[#5A3A2B] opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={13} />
                  </div>
                </div>
                <div className="mt-3 px-1">
                  <h3 className="font-nunito font-bold text-[14px] text-[#5A3A2B] group-hover:text-[#D84A3A] transition-colors">{item.name}</h3>
                  <p className="font-inter text-[11px] text-[#A89E98] mt-0.5 mb-1.5 line-clamp-2">{item.desc}</p>
                  <span className="font-fredoka font-semibold text-[15px]" style={{ color: item.color }}>{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
