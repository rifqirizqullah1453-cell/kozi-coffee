import { useRef, useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, Sparkles, Palette, Music } from 'lucide-react';
import { DecoKeyframes, Ring, GradientBlob } from '@/components/Decorations';
import { Sakura, Enso, Chochin, JKey } from '@/components/JapaneseMotifs';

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

const smallEvents = [
  {
    title: 'Live Drawing',
    date: 'Setiap Minggu',
    time: '15:00 - 18:00',
    icon: Palette,
    color: '#D4A017',
    bgColor: '#FDF8E8',
  },
  {
    title: 'Acoustic Night',
    date: 'Setiap Jumat',
    time: '19:00 - 22:00',
    icon: Music,
    color: '#2B3A4E',
    bgColor: '#EEF1F5',
  },
  {
    title: 'Coffee Tasting',
    date: '1x per Bulan',
    time: '10:00 - 12:00',
    icon: Sparkles,
    color: '#5A3A2B',
    bgColor: '#F5F0E8',
  },
];

export default function EventsSection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
    <section id="events" className="relative py-24 md:py-32 bg-[#FAF8F4] overflow-hidden">
      <JKey />
      <Enso s={100} t="4%" r="2%" c="#D84A3A" d={8.1} />
      <Chochin s={42} b="10%" l="2%" c="#D84A3A" d={7.3} />
      <Sakura s={22} t="55%" l="4%" c="#D4A017" rot={28} d={5.8} />
      <Sakura s={16} t="50%" r="3%" c="#5A3A2B" rot={-18} d={6.2} />
      <DecoKeyframes />
      <Ring size={180} top="10%" right="-5%" opacity={0.05} />
      <Ring size={100} bottom="15%" left="-4%" color="#5A3A2B" opacity={0.04} />
      <GradientBlob top="-10%" right="20%" size={300} opacity={0.02} />
      <GradientBlob bottom="-5%" left="10%" size={250} color="#D4A017" opacity={0.015} />
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 border border-[#D84A3A]/10 rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-24 h-24 border border-[#5A3A2B]/8 rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={hRef} className="text-center mb-10">
          <span className={`inline-flex items-center gap-1.5 text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Sparkles size={12} /> What&apos;s Happening
          </span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-3 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Upcoming <span className="text-[#D84A3A]">Events</span>
          </h2>
          <p className={`font-inter text-[#7A6B63] text-sm max-w-[450px] mx-auto transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            More than just coffee. Experience art, music, and community at KOZI.
          </p>
        </div>

        {/* Featured Event — BIG bold card like KOZI poster */}
        <div ref={cRef} className={`mb-5 transition-all duration-700 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="group relative bg-[#D84A3A] rounded-2xl overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 20% 80%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, white 0%, transparent 40%)',
              }}
            />
            {/* Floating decorative circles */}
            <div className="absolute top-4 right-8 w-16 h-16 border-2 border-white/20 rounded-full pointer-events-none" />
            <div className="absolute bottom-6 left-6 w-10 h-10 border-2 border-white/15 rounded-full pointer-events-none" />
            <div className="absolute top-8 right-24 w-6 h-6 bg-white/10 rounded-full pointer-events-none" />

            <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              {/* Left: Content */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Flash Tattoo', 'Live Drawing', 'Secondhand Stuff'].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white font-nunito font-bold text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-fredoka font-semibold text-white text-2xl md:text-3xl lg:text-4xl mb-1">
                  Weekend Pop-Up!
                </h3>
                <p className="font-inter text-white/70 text-sm mb-1">@ KOZI Saturnus</p>
                <p className="font-inter text-white/80 text-[13px] max-w-[500px] mb-5">
                  Akhir bulan rame bareng karya, kopi, dan hal-hal seru. Datang pesen, ngopi, cari barang lucu!
                </p>
                <div className="flex flex-wrap gap-4 text-[11px] font-nunito font-bold text-white/70">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-white" /> 30-31 Mei 2026
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-white" /> 14:00 - 20:00
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-white" /> Jl. Saturnus Raya No.30, Bandung
                  </span>
                </div>
              </div>

              {/* Right: CTA */}
              <div className="shrink-0 flex flex-col items-start md:items-center gap-3">
                <div className="text-white">
                  <p className="font-fredoka font-semibold text-4xl md:text-5xl">30-31</p>
                  <p className="font-nunito font-bold text-sm tracking-[0.15em] uppercase text-white/70">Mei 2026</p>
                </div>
                <a
                  href="https://instagram.com/kozi.coffee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#D84A3A] font-nunito font-bold text-[12px] rounded-full hover:bg-white/90 transition-colors"
                >
                  Lihat Detail <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Small Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          {smallEvents.map((event, i) => {
            const Icon = event.icon;
            return (
              <div
                key={event.title}
                className={`group bg-white rounded-2xl border border-[#E8DCCB]/20 p-5 hover:shadow-lg hover:border-[#E8DCCB]/40 transition-all duration-500 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${i * 80 + 200}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: event.bgColor }}
                  >
                    <Icon size={16} style={{ color: event.color }} />
                  </div>
                  <div>
                    <h4 className="font-fredoka font-semibold text-[#5A3A2B] text-base group-hover:text-[#D84A3A] transition-colors">
                      {event.title}
                    </h4>
                  </div>
                </div>
                <p className="font-inter text-[#7A6B63] text-[12px] leading-relaxed mb-3">
                  {event.title === 'Live Drawing' && 'Nonton live drawing langsung dari seniman lokal Bandung. Gratis!'}
                  {event.title === 'Acoustic Night' && 'Malam minggu bareng musik akustik lokal. Nikmati kopi sambil dengerin lagu live.'}
                  {event.title === 'Coffee Tasting' && 'Jelajahi berbagai single origin coffee dengan cupping session bersama barista kami.'}
                </p>
                <div className="flex flex-wrap gap-3 text-[10px] font-nunito font-bold text-[#A89E98]">
                  <span className="flex items-center gap-1">
                    <Calendar size={10} className="text-[#D84A3A]" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={10} className="text-[#D84A3A]" /> {event.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
