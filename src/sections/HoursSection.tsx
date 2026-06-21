import { useRef, useState, useEffect } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { DecoKeyframes, Ring } from '@/components/Decorations';
import { Mizu, Sakura, Chochin, JKey } from '@/components/JapaneseMotifs';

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

const schedule = [
  { day: 'Senin', time: '08:00 - 23:00' },
  { day: 'Selasa', time: '08:00 - 23:00' },
  { day: 'Rabu', time: '08:00 - 23:00' },
  { day: 'Kamis', time: '08:00 - 23:00' },
  { day: 'Jumat', time: '08:00 - 23:00' },
  { day: 'Sabtu', time: '08:00 - 23:00' },
  { day: 'Minggu', time: '08:00 - 23:00' },
];

export default function HoursSection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
        <section id="hours" className="relative py-20 md:py-28 bg-[#FAF8F4] overflow-hidden">
      <JKey />
      <Mizu s={40} t="5%" r="2%" c="#D84A3A" rot={18} d={7.3} />
      <Chochin s={36} b="10%" l="2%" c="#5A3A2B" d={8.5} />
      <Sakura s={18} t="50%" l="4%" c="#D4A017" rot={-22} d={6.7} />
      <DecoKeyframes />
      <Ring size={160} top="-5%" right="-5%" opacity={0.05} />
      <Ring size={90} bottom="10%" left="-3%" color="#5A3A2B" opacity={0.04} />
      {/* Background decorations */}
      <div className="max-w-[800px] mx-auto px-6 md:px-12">
        <div ref={hRef} className="text-center mb-10">
          <span className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Clock size={12} className="inline mr-1 -mt-0.5" /> Jam Operasional
          </span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Kapan Saja, <span className="text-[#D84A3A]">Kopi Siap</span>
          </h2>
          <p className={`font-inter text-[#7A6B63] text-sm transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Buka setiap hari untuk menemani harimu.
          </p>
        </div>

        <div ref={cRef} className={`bg-white rounded-2xl border border-[#E8DCCB]/20 shadow-sm overflow-hidden transition-all duration-700 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="divide-y divide-[#E8DCCB]/10">
            {schedule.map((s, i) => (
              <div key={s.day} className="flex items-center justify-between px-6 py-3 hover:bg-[#FAF8F4] transition-colors"
                style={{ transitionDelay: `${i * 30}ms` }}>
                <span className="font-nunito font-bold text-[13px] text-[#5A3A2B]">{s.day}</span>
                <span className="font-inter text-[13px] text-[#7A6B63]">{s.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick info */}
        <div className={`mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 transition-all duration-700 delay-300 ${cV ? 'opacity-100' : 'opacity-0'}`}>
          <span className="flex items-center gap-1.5 font-inter text-[12px] text-[#7A6B63]">
            <MapPin size={12} className="text-[#D84A3A]" /> Jl. Dipati Ukur No.108
          </span>
          <span className="flex items-center gap-1.5 font-inter text-[12px] text-[#7A6B63]">
            <Phone size={12} className="text-[#D84A3A]" /> +62 811-2345-6789
          </span>
        </div>
      </div>
    </section>
  );
}
