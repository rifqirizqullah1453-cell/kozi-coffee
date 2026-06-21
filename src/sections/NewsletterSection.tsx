import { useState, useRef, useEffect } from 'react';
import { Mail, Gift, ArrowRight, Check } from 'lucide-react';
import { DecoKeyframes, Ring } from '@/components/Decorations';
import { Sakura, Wave, Temari, JKey } from '@/components/JapaneseMotifs';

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

export default function NewsletterSection() {
  const { ref: sRef, isInView: sV } = useInView(0.2);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubmitted(true);
      setTimeout(() => { setSubmitted(false); setEmail(''); }, 3000);
    }
  };

  return (
    <section className="relative py-16 md:py-20 bg-[#FAF8F4] overflow-hidden">
      <JKey />
      <Sakura s={18} t="15%" l="5%" c="#D84A3A" rot={22} d={5.2} />
      <Wave w={45} b="15%" r="4%" c="#5A3A2B" rot={-12} d={7.3} />
      <Temari s={30} t="50%" r="5%" c="#D4A017" rot={18} d={8.5} />
      <DecoKeyframes />
      <Ring size={120} top="-10%" right="8%" opacity={0.04} />
      <Ring size={70} bottom="-5%" left="12%" color="#5A3A2B" opacity={0.03} />
      {/* Subtle decorations */}
      <div className="absolute top-8 left-12 w-24 h-24 border border-[#D84A3A]/8 rounded-full pointer-events-none" />
      <div className="absolute bottom-8 right-16 w-16 h-16 border border-[#E8DCCB]/20 rounded-full pointer-events-none" />

      <div ref={sRef} className="max-w-[600px] mx-auto px-6 md:px-12 text-center">
        <div className={`transition-all duration-700 ${sV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="inline-flex items-center gap-1.5 text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3">
            <Gift size={12} /> Stay in the Loop
          </span>
          <h2 className="font-fredoka font-semibold text-[#5A3A2B] text-2xl md:text-3xl mb-2">
            Dapatkan Promo & Event Updates
          </h2>
          <p className="font-inter text-[#7A6B63] text-[13px] mb-6">
            Langganan newsletter KOZI dan dapatkan info promo, event, dan menu baru langsung di inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-[420px] mx-auto">
            <div className="relative flex-1">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A89E98]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@kamu.com"
                className="w-full pl-9 pr-4 py-3 bg-white border border-[#E8DCCB]/30 rounded-full font-inter text-[13px] text-[#5A3A2B] placeholder:text-[#A89E98] focus:outline-none focus:border-[#D84A3A] focus:ring-1 focus:ring-[#D84A3A]/20 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitted}
              className={`px-5 py-3 rounded-full font-nunito font-bold text-[12px] transition-all duration-300 flex items-center justify-center gap-1.5 shrink-0 ${
                submitted
                  ? 'bg-[#4CAF50] text-white'
                  : 'bg-[#D84A3A] text-white hover:bg-[#C04335]'
              }`}
            >
              {submitted ? (
                <>
                  <Check size={14} /> Tersimpan!
                </>
              ) : (
                <>
                  Langganan <ArrowRight size={12} />
                </>
              )}
            </button>
          </form>

          <p className="font-inter text-[#A89E98] text-[10px] mt-3">
            Gratis. Unsubscribe kapan saja. No spam, we promise.
          </p>
        </div>
      </div>
    </section>
  );
}
