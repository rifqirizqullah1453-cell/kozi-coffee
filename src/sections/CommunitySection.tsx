import { useRef, useState, useEffect } from 'react';
import { Users, Heart } from 'lucide-react';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Enso, Sakura, Tsuru, JKey } from '@/components/JapaneseMotifs';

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

const values = [
  { icon: Users, title: 'Community First', desc: 'We believe great coffee brings people together. From the 1st to the 8th, always through friends.' },
  { icon: Heart, title: 'We Care', desc: 'About coffee, about people, about the details. Everything else matters just as much.' },
];

export default function CommunitySection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
        <section id="community" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Enso s={85} b="10%" l="2%" c="#D4A017" d={7.3} />
      <Sakura s={20} t="6%" r="3%" c="#D84A3A" rot={-12} d={6.7} />
      <Tsuru s={45} t="50%" l="2%" c="#5A3A2B" rot={15} d={9.1} />
      <DecoKeyframes />
      <Ring size={180} top="10%" left="-5%" opacity={0.05} />
      <Ring size={100} bottom="15%" right="-4%" color="#5A3A2B" opacity={0.04} />
      <CoffeeBeanSVG size={26} top="8%" right="12%" rotate={25} />
      <CoffeeBeanSVG size={20} bottom="25%" left="10%" color="#5A3A2B" opacity={0.05} rotate={-35} />
      <GradientBlob bottom="10%" left="20%" size={300} color="#D4A017" opacity={0.02} />
      {/* Red bold block — like their anniversary poster */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#D84A3A] rounded-bl-[80px] opacity-[0.06] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-[#1A2B5E] rounded-tr-[60px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div ref={hRef} className="text-center mb-12">
          <span className={`inline-flex items-center gap-2 text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Users size={13} /> Our Community
          </span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Through Friends,
            <br />
            <span className="text-[#D84A3A]">Everything Grows</span>
          </h2>
          <p className={`font-inter text-[#7A6B63] text-sm max-w-[450px] mx-auto transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            KOZI started as a small dream and grew into 8 branches across Indonesia — all because of the community that believed in us.
          </p>
        </div>

        {/* Polaroid appreciation collage style */}
        <div ref={cRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {values.map((v, i) => (
            <div key={i} className={`bg-white rounded-2xl p-6 md:p-8 border border-[#E8DCCB]/20 shadow-sm hover:shadow-md transition-all duration-500 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: cV ? `${i * 100}ms` : '0ms' }}>
              <div className="w-12 h-12 rounded-xl bg-[#D84A3A]/10 flex items-center justify-center mb-4">
                <v.icon size={22} className="text-[#D84A3A]" />
              </div>
              <h3 className="font-nunito font-bold text-lg text-[#5A3A2B] mb-2">{v.title}</h3>
              <p className="font-inter text-[#7A6B63] text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Big community photo — polaroid style */}
        <div className={`transition-all duration-700 delay-300 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-white p-3 pb-8 rounded-xl shadow-lg max-w-[700px] mx-auto rotate-[-1deg]">
            <div className="rounded-lg overflow-hidden">
              <img src="/assets/kozi-community.jpg" alt="KOZI Coffee Community" className="w-full h-[250px] md:h-[350px] object-cover" />
            </div>
            <p className="font-nunito font-bold text-[12px] text-[#A89E98] mt-4 text-center">
              #KOZICoffee #ThroughFriends #CommunityFirst
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
