import { useState, useRef, useEffect } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { DecoKeyframes, Ring, GradientBlob } from '@/components/Decorations';
import { Sakura, Enso, Temari, JKey } from '@/components/JapaneseMotifs';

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

const faqs = [
  {
    q: 'Jam berapa KOZI Coffee buka?',
    a: 'KOZI Coffee buka setiap hari dari jam 08:00 pagi hingga 23:00 malam, termasuk hari libur nasional. Kami siap menemani harimu dengan kopi dan makanan enak!',
  },
  {
    q: 'Apakah ada WiFi di KOZI Coffee?',
    a: 'Tentu! Semua cabang KOZI Coffee menyediakan WiFi gratis dengan kecepatan tinggi. Tanyakan passwordnya ke barista kami saat pesan.',
  },
  {
    q: 'Apakah ada area parkir?',
    a: 'Cabang Dipatiukur memiliki area parkir terbatas di depan toko. Untuk cabang lain, biasanya tersedia parkir di sekitar area. Kami juga bekerjasama dengan beberapa tempat parkir di sekitar.',
  },
  {
    q: 'Boleh merokok di dalam?',
    a: 'Semua area indoor KOZI Coffee 100% bebas rokok. Namun, beberapa cabang memiliki outdoor seating area yang bisa digunakan untuk merokok. Tanyakan ke staff kami ya!',
  },
  {
    q: 'Bisa reservasi tempat untuk grup?',
    a: 'Bisa! Untuk grup di atas 8 orang, kami sarankan untuk reservasi minimal 1 hari sebelumnya melalui WhatsApp ke nomor +62 811-2345-6789.',
  },
  {
    q: 'Apakah ada menu vegetarian/vegan?',
    a: 'Ada! Beberapa menu kami seperti salad, beberapa jenis bread, dan beberapa minuman non-dairy bisa disesuaikan. Tanyakan opsi vegetarian/vegan ke barista kami.',
  },
  {
    q: 'Bisa bawa hewan peliharaan?',
    a: 'Hewan peliharaan diperbolehkan di outdoor seating area. Untuk indoor, hanya service animal yang diperbolehkan.',
  },
  {
    q: 'Apakah menerima pesanan catering atau bulk order?',
    a: 'Ya, kami menerima catering dan bulk order untuk acara kantor, ulang tahun, dan acara lainnya. Hubungi kami via WhatsApp minimal 3 hari sebelum acara.',
  },
];

function FAQItem({ item, index, isOpen, onToggle, cV }: {
  item: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  cV: boolean;
}) {
  return (
    <div
      className={`border-b border-[#E8DCCB]/20 last:border-0 transition-all duration-500 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: `${index * 60 + 100}ms` }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left group"
      >
        <span className={`font-nunito font-bold text-sm pr-4 transition-colors ${isOpen ? 'text-[#D84A3A]' : 'text-[#5A3A2B] group-hover:text-[#D84A3A]'}`}>
          {item.q}
        </span>
        <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[#D84A3A] text-white rotate-180' : 'bg-[#F5F0E8] text-[#5A3A2B]'}`}>
          <ChevronDown size={14} strokeWidth={2.5} />
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: isOpen ? '200px' : '0px' }}
      >
        <p className="font-inter text-[#7A6B63] text-[13px] leading-relaxed pb-4 pr-12">
          {item.a}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
        <section id="faq" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Enso s={75} t="4%" r="2%" c="#5A3A2B" d={8.1} />
      <Temari s={34} b="10%" l="3%" c="#D84A3A" rot={12} d={9.1} />
      <Sakura s={16} t="50%" r="4%" c="#D4A017" rot={20} d={6.2} />
      <DecoKeyframes />
      <Ring size={160} top="5%" right="-5%" opacity={0.05} />
      <Ring size={100} bottom="8%" left="-3%" color="#5A3A2B" opacity={0.04} />
      <GradientBlob top="60%" right="-10%" size={250} opacity={0.02} />
      {/* Decorations */}
      <div className="absolute top-20 left-10 w-28 h-28 border border-[#D84A3A]/8 rounded-full pointer-events-none" />
      <div className="absolute bottom-16 right-16 w-20 h-20 border border-[#5A3A2B]/6 rounded-full pointer-events-none" />

      <div className="max-w-[800px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={hRef} className="text-center mb-12">
          <span className={`inline-flex items-center gap-1.5 text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <HelpCircle size={12} /> Frequently Asked
          </span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Questions? <span className="text-[#D84A3A]">Answered.</span>
          </h2>
          <p className={`font-inter text-[#7A6B63] text-sm max-w-[400px] mx-auto transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Semua yang perlu kamu tahu sebelum datang ke KOZI Coffee.
          </p>
        </div>

        {/* FAQ List */}
        <div ref={cRef} className="bg-[#FAF8F4] rounded-2xl border border-[#E8DCCB]/20 px-4 md:px-8">
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              cV={cV}
            />
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-8 transition-all duration-700 delay-500 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="font-inter text-[#A89E98] text-[12px]">
            Masih punya pertanyaan?{' '}
            <a
              href="https://wa.me/6281123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D84A3A] font-nunito font-bold hover:underline"
            >
              Chat kami di WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
