import { useRef, useState, useEffect, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { DecoKeyframes, Ring, GradientBlob } from '@/components/Decorations';
import { Sakura, Wave, Tsuru, JKey } from '@/components/JapaneseMotifs';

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

const reviews = [
  { name: 'Sarah L.', text: 'The coziest coffee shop in Bandung! Their Koldbrown is absolutely amazing and the brisket ricebowl is a must-try.', rating: 5 },
  { name: 'Rizky M.', text: 'Love the Japanese-Scandinavian vibe. The ramen is authentic and the coffee is top-notch. Staff is super friendly!', rating: 5 },
  { name: 'Diana K.', text: 'Best matcha latte in town! The space is so warm and inviting. I come here almost every weekend.', rating: 5 },
  { name: 'Andi W.', text: 'Great place for meetings. Good WiFi, delicious coffee, and the quiet atmosphere is perfect for focused work.', rating: 4 },
  { name: 'Putri A.', text: 'The smoked brisket platter is to die for! This is my go-to spot in Bandung.', rating: 5 },
  { name: 'Kevin T.', text: 'Love the vibe here! The Butterscotch Latte is my favorite. Perfect ambiance for meetups.', rating: 5 },
];

export default function ReviewsSection() {
  const { ref: headerRef, isInView: headerVisible } = useInView(0.2);
  const { ref: cardsRef, isInView: cardsVisible } = useInView(0.1);
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);
  const visible = reviews.slice(page * perPage, (page + 1) * perPage);

  const prev = useCallback(() => setPage(p => Math.max(0, p - 1)), []);
  const next = useCallback(() => setPage(p => Math.min(totalPages - 1, p + 1)), [totalPages]);

  return (
        <section id="reviews" className="relative py-24 md:py-32 bg-[#FAF8F4] overflow-hidden">
      <JKey />
      <Wave w={52} t="5%" l="2%" c="#D84A3A" d={6.7} />
      <Sakura s={20} b="8%" r="3%" c="#5A3A2B" rot={-18} d={8.1} />
      <Tsuru s={42} b="50%" l="2%" c="#D84A3A" rot={10} d={7.3} />
      <DecoKeyframes />
      <Ring size={220} top="-5%" left="-5%" opacity={0.05} />
      <Ring size={130} bottom="5%" right="-4%" color="#5A3A2B" opacity={0.04} />
      <GradientBlob top="20%" right="-10%" size={280} opacity={0.02} />
      {/* Background decorations */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div ref={headerRef} className="text-center mb-12">
          <span
            className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Testimonials
          </span>
          <h2
            className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            What People Say
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {visible.map((r, i) => (
            <div
              key={`${page}-${i}`}
              className={`bg-white rounded-2xl p-6 border border-[#E8DCCB]/20 hover:shadow-lg hover:shadow-[#D84A3A]/5 transition-all duration-400 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: cardsVisible ? `${i * 100}ms` : '0ms' }}
            >
              <Quote size={22} className="text-[#E8DCCB] mb-3" />
              <p className="font-inter text-[#5A3A2B] text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <span className="font-nunito font-bold text-sm text-[#5A3A2B]">{r.name}</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={13} className={j < r.rating ? 'fill-[#E29B5B] text-[#E29B5B]' : 'text-[#E8DCCB]'} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`flex items-center justify-center gap-3 transition-all duration-500 ${
            cardsVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button onClick={prev} disabled={page === 0}
            className="w-8 h-8 rounded-full border border-[#E8DCCB] flex items-center justify-center text-[#5A3A2B] disabled:opacity-30 hover:border-[#D84A3A] hover:text-[#D84A3A] transition-colors">
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === page ? 'bg-[#D84A3A] w-6' : 'bg-[#E8DCCB] w-2.5 hover:bg-[#D84A3A]/40'}`} />
          ))}
          <button onClick={next} disabled={page === totalPages - 1}
            className="w-8 h-8 rounded-full border border-[#E8DCCB] flex items-center justify-center text-[#5A3A2B] disabled:opacity-30 hover:border-[#D84A3A] hover:text-[#D84A3A] transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
