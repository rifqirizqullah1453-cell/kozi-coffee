import { useRef, useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Enso, Sakura, Sensu, JKey } from '@/components/JapaneseMotifs';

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

const platforms = [
  {
    name: 'GoFood',
    logo: '/assets/logo-gofood.png',
    color: '#00AA13',
    href: 'https://gofood.link/a/xyz',
  },
  {
    name: 'GrabFood',
    logo: '/assets/logo-grabfood.png',
    color: '#00B14F',
    href: 'https://grab.onelink.me/xyz',
  },
  {
    name: 'ShopeeFood',
    logo: '/assets/logo-shopeefood.png',
    color: '#EE4D2D',
    href: 'https://shopee.co.id/universal-link/now-food',
  },
];

export default function DeliverySection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
        <section id="delivery" className="relative py-20 md:py-28 bg-white overflow-hidden">
      <JKey />
      <Enso s={70} b="10%" r="2%" c="#D84A3A" d={5.2} />
      <Sakura s={18} t="6%" l="2%" c="#5A3A2B" rot={18} d={7.3} />
      <Sensu s={38} t="55%" r="3%" c="#D4A017" rot={25} d={8.1} />
      <DecoKeyframes />
      <Ring size={200} top="5%" right="-5%" opacity={0.05} />
      <Ring size={100} bottom="10%" left="-4%" color="#5A3A2B" opacity={0.04} />
      <CoffeeBeanSVG size={22} top="12%" left="10%" rotate={15} />
      <GradientBlob top="-10%" right="20%" size={250} opacity={0.02} />
      {/* Background decorations */}
      <div className="max-w-[800px] mx-auto px-6 md:px-12">
        <div ref={hRef} className="text-center mb-10">
          <span className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Pesan Antar
          </span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Pesan <span className="text-[#D84A3A]">Dari Rumah</span>
          </h2>
          <p className={`font-inter text-[#7A6B63] text-sm transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            KOZI Coffee tersedia di platform delivery favoritmu.
          </p>
        </div>

        <div ref={cRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {platforms.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col items-center gap-3 p-5 rounded-2xl border border-[#E8DCCB]/20 hover:shadow-lg transition-all duration-400 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: cV ? `${i * 100}ms` : '0ms' }}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#FAF8F4] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                <img src={p.logo} alt={p.name} className="w-10 h-10 object-contain" />
              </div>
              <div className="text-center">
                <h3 className="font-nunito font-bold text-[14px] text-[#5A3A2B] group-hover:text-[#D84A3A] transition-colors">{p.name}</h3>
                <p className="font-inter text-[11px] text-[#7A6B63] mt-0.5">Pesan sekarang</p>
              </div>
              <div className="w-7 h-7 rounded-full bg-[#FAF8F4] flex items-center justify-center text-[#A89E98] group-hover:bg-[#D84A3A] group-hover:text-white transition-all duration-300">
                <ExternalLink size={12} />
              </div>
            </a>
          ))}
        </div>

        <p className={`mt-6 text-center font-inter text-[11px] text-[#A89E98] transition-all duration-700 delay-400 ${cV ? 'opacity-100' : 'opacity-0'}`}>
          Klik untuk pesan via aplikasi. Tersedia di area sekitar Bandung.
        </p>
      </div>
    </section>
  );
}
