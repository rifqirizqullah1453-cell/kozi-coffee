import { useRef, useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, Users, Coffee } from 'lucide-react';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Sakura, Mizu, Sensu, JKey } from '@/components/JapaneseMotifs';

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

const jobs = [
  {
    title: 'Barista',
    type: 'Full-time',
    location: 'Dipatiukur, Bandung',
    description: 'Bikin kopi yang enak dan kasih pengalaman terbaik buat setiap customer.',
    icon: Coffee,
  },
  {
    title: 'Kitchen Staff',
    type: 'Full-time',
    location: 'Dipatiukur, Bandung',
    description: 'Siapin makanan Jepang & Western dengan cinta dan konsistensi.',
    icon: Briefcase,
  },
  {
    title: 'Shift Supervisor',
    type: 'Full-time',
    location: 'Semua Cabang',
    description: 'Pimpin tim dan pastikan operasional cafe berjalan lancar.',
    icon: Users,
  },
];

export default function CareersSection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
        <section id="careers" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Mizu s={36} t="5%" r="2%" c="#D84A3A" rot={12} d={6.7} />
      <Sakura s={20} b="10%" l="2%" c="#5A3A2B" rot={-18} d={7.3} />
      <Sensu s={40} b="50%" r="3%" c="#D84A3A" rot={-20} d={8.5} />
      <DecoKeyframes />
      <Ring size={200} top="5%" right="-5%" opacity={0.05} />
      <Ring size={120} bottom="10%" left="-4%" color="#5A3A2B" opacity={0.04} />
      <CoffeeBeanSVG size={24} top="20%" right="8%" rotate={40} />
      <CoffeeBeanSVG size={18} bottom="30%" left="12%" color="#5A3A2B" opacity={0.05} rotate={-25} />
      <GradientBlob top="40%" right="-15%" size={350} opacity={0.02} />
      {/* Decorations */}
      <div className="absolute top-16 right-10 w-28 h-28 border border-[#D84A3A]/8 rounded-full pointer-events-none" />
      <div className="absolute bottom-12 left-8 w-20 h-20 border border-[#5A3A2B]/6 rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={hRef} className="text-center mb-12">
          <span className={`inline-flex items-center gap-1.5 text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Briefcase size={12} /> Join the Team
          </span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Grow With <span className="text-[#D84A3A]">KOZI</span>
          </h2>
          <p className={`font-inter text-[#7A6B63] text-sm max-w-[450px] mx-auto transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Passionate about coffee and community? Kami selalu cari orang-orang keren untuk bergabung.
          </p>
        </div>

        {/* Why KOZI */}
        <div className={`flex flex-wrap justify-center gap-4 mb-10 transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {[
            { label: 'Gaji Kompetitif', icon: '💰' },
            { label: 'Free Coffee', icon: '☕' },
            { label: 'Training', icon: '📚' },
            { label: 'Career Growth', icon: '📈' },
            { label: 'Fun Team', icon: '🤝' },
          ].map((benefit) => (
            <span
              key={benefit.label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F4] rounded-full font-nunito font-bold text-[11px] text-[#5A3A2B] border border-[#E8DCCB]/20"
            >
              <span>{benefit.icon}</span> {benefit.label}
            </span>
          ))}
        </div>

        {/* Job Cards */}
        <div ref={cRef} className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 max-w-[900px] mx-auto">
          {jobs.map((job, i) => {
            const Icon = job.icon;
            return (
              <div
                key={job.title}
                className={`group bg-[#FAF8F4] rounded-2xl border border-[#E8DCCB]/20 p-5 hover:shadow-md hover:border-[#E8DCCB]/40 transition-all duration-500 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${i * 80 + 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FDF0EF] flex items-center justify-center">
                    <Icon size={16} className="text-[#D84A3A]" />
                  </div>
                  <div>
                    <h3 className="font-fredoka font-semibold text-[#5A3A2B] text-base group-hover:text-[#D84A3A] transition-colors">
                      {job.title}
                    </h3>
                    <span className="font-nunito font-bold text-[10px] text-[#A89E98]">{job.type}</span>
                  </div>
                </div>
                <p className="font-inter text-[#7A6B63] text-[12px] leading-relaxed mb-3">
                  {job.description}
                </p>
                <div className="flex items-center gap-1 text-[#A89E98]">
                  <MapPin size={10} />
                  <span className="font-inter text-[11px]">{job.location}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className={`text-center mt-8 transition-all duration-700 delay-400 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <a
            href="https://wa.me/6281123456789?text=Halo%20KOZI!%20Saya%20tertarik%20bergabung%20dengan%20tim%20KOZI%20Coffee."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#D84A3A] text-white font-nunito font-bold text-[12px] rounded-full hover:bg-[#C04335] transition-colors shadow-sm"
          >
            <Clock size={13} />
            Apply via WhatsApp
            <ArrowRight size={12} />
          </a>
          <p className="font-inter text-[#A89E98] text-[11px] mt-3">
            Kirim CV & portfolio ke WhatsApp kami
          </p>
        </div>
      </div>
    </section>
  );
}
