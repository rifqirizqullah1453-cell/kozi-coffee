import { useEffect, useRef, useState } from 'react';
import { menuCategories } from '@/data/menu';
import { DecoKeyframes, Ring, GradientBlob } from '@/components/Decorations';
import { Wave, Sakura, Sensu, JKey } from '@/components/JapaneseMotifs';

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

export default function MenuSection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: iRef, isInView: iV } = useInView(0.1);
  const [activeCat, setActiveCat] = useState(0);
  const cat = menuCategories[activeCat];

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-[#FAF8F4] overflow-hidden">
      <JKey />
      <Wave w={55} t="8%" r="2%" c="#D4A017" rot={18} d={6.7} />
      <Sakura s={20} b="8%" l="3%" c="#D4A017" rot={25} d={5.2} />
      <Sensu s={42} t="55%" r="3%" c="#D84A3A" rot={-15} d={8.5} />
      <DecoKeyframes />
      <Ring size={240} top="-8%" left="-6%" opacity={0.05} />
      <Ring size={150} bottom="5%" right="-5%" color="#5A3A2B" opacity={0.04} />
      <GradientBlob top="30%" left="-20%" size={400} opacity={0.02} />
      <GradientBlob bottom="20%" right="-15%" size={350} color="#D4A017" opacity={0.015} />
      {/* Background decorations */}
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={hRef} className="text-center mb-10">
          <span className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Our Menu</span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>What We Serve</h2>
          <p className={`font-inter text-[#7A6B63] text-sm max-w-[400px] mx-auto transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Prices exclude tax & service. All items crafted with care.</p>
        </div>

        {/* Category Tabs - Sticker style */}
        <div className="mb-8 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          <div className="flex gap-2 min-w-max justify-start md:justify-center px-1">
            {menuCategories.map((c, i) => (
              <button key={c.id} onClick={() => setActiveCat(i)}
                className={`px-4 py-2.5 rounded-xl font-nunito font-bold text-[12px] transition-all duration-200 whitespace-nowrap ${
                  activeCat === i
                    ? 'bg-[#D84A3A] text-white shadow-md'
                    : 'bg-white text-[#5A3A2B]/60 border border-[#E8DCCB]/40 hover:border-[#D84A3A]/30 hover:text-[#5A3A2B]'
                }`}>
                {c.label}
                <span className={`ml-1.5 text-[10px] ${activeCat === i ? 'text-white/70' : 'text-[#A89E98]'}`}>{c.items.length}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Items Card */}
        <div ref={iRef} className={`bg-white rounded-2xl border border-[#E8DCCB]/20 shadow-sm overflow-hidden transition-all duration-700 ${iV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {/* Category header with KOZI red accent */}
          <div className="px-6 py-4 border-b border-[#E8DCCB]/15 flex items-center justify-between bg-gradient-to-r from-[#FAF8F4] to-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#D84A3A]/10 flex items-center justify-center">
                <span className="font-nunito font-bold text-[13px] text-[#D84A3A]">{cat.label.charAt(0)}</span>
              </div>
              <div>
                <h3 className="font-nunito font-bold text-[14px] text-[#5A3A2B]">{cat.label}</h3>
                <p className="font-inter text-[11px] text-[#A89E98]">{cat.items.length} items</p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="divide-y divide-[#E8DCCB]/8">
            {cat.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between gap-4 px-6 py-3 hover:bg-[#FAF8F4] transition-colors duration-150 group">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="w-2 h-2 rounded-full bg-[#D84A3A]/20 group-hover:bg-[#D84A3A] transition-colors flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-nunito font-bold text-[13px] text-[#5A3A2B] group-hover:text-[#D84A3A] transition-colors truncate">{item.name}</span>
                      {item.tag && (
                        <span className="flex-shrink-0 px-2 py-0.5 bg-[#D84A3A]/8 text-[#D84A3A] rounded-full font-nunito font-bold text-[8px] uppercase">{item.tag}</span>
                      )}
                    </div>
                    {item.desc && <span className="font-inter text-[10px] text-[#A89E98]">{item.desc}</span>}
                  </div>
                </div>
                <span className="flex-shrink-0 font-fredoka font-semibold text-sm text-[#D84A3A]">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className={`mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 transition-all duration-700 delay-300 ${iV ? 'opacity-100' : 'opacity-0'}`}>
          <span className="font-nunito font-bold text-[10px] text-[#5A3A2B] uppercase tracking-wider">Add Ons:</span>
          {['Pillow 5K', 'Extra Shot 5K', 'Special Milk 5K', 'Ice Cube 2K', 'Kerupuk 3K', 'Nasi 5K', 'Telur 5K'].map(a => (
            <span key={a} className="font-inter text-[11px] text-[#7A6B63]">{a}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
