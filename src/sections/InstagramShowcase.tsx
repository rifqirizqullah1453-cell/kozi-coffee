import { useRef, useState, useEffect } from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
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

const hashtags = [
  '#KOZICoffee',
  '#ThroughFriends',
  '#CommunityFirst',
  '#NeighbourhoodCoffeeShop',
  '#HumbleCoffeeShop',
  '#Appreciat10n',
];

const stats = [
  { label: 'Followers', value: '15.2K' },
  { label: 'Posts', value: '892' },
  { label: 'Tags', value: '6.4K' },
];

export default function InstagramShowcase() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: cRef, isInView: cV } = useInView(0.1);

  return (
    <section id="instagram" className="relative py-24 md:py-32 bg-[#FAF8F4] overflow-hidden">
      <JKey />
      <Sakura s={18} t="5%" l="2%" c="#D84A3A" rot={-15} d={5.8} />
      <Enso s={65} b="10%" r="2%" c="#5A3A2B" d={7.3} />
      <Chochin s={34} t="50%" l="3%" c="#D4A017" d={8.5} />
      <DecoKeyframes />
      <Ring size={220} top="-8%" right="-6%" opacity={0.05} />
      <Ring size={130} bottom="10%" left="-5%" color="#5A3A2B" opacity={0.04} />
      <GradientBlob top="50%" right="-15%" size={350} opacity={0.018} />
      {/* Decorative elements */}
      <div className="absolute top-12 right-12 w-36 h-36 border border-[#D84A3A]/8 rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-8 w-24 h-24 border border-[#E8DCCB]/20 rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={hRef} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className={`inline-flex items-center gap-1.5 text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Instagram size={12} /> @kozi.coffee
            </span>
            <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-3 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Share Your <span className="text-[#D84A3A]">Moments</span>
            </h2>
            <p className={`font-inter text-[#7A6B63] text-sm max-w-[400px] transition-all duration-700 delay-200 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Tag kami di Instagram dan jadi bagian dari komunitas KOZI.
            </p>
          </div>

          {/* Stats */}
          <div className={`flex gap-6 mt-6 md:mt-0 transition-all duration-700 delay-300 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-fredoka font-semibold text-[#5A3A2B] text-xl">{s.value}</p>
                <p className="font-inter text-[#A89E98] text-[11px]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hashtag Banner */}
        <div
          ref={cRef}
          className={`relative bg-gradient-to-r from-[#D84A3A] to-[#C04335] rounded-2xl p-6 md:p-8 mb-8 overflow-hidden transition-all duration-700 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-10 w-20 h-20 bg-white/5 rounded-full translate-y-1/2" />

          <div className="relative z-10 flex flex-wrap gap-2">
            {hashtags.map((tag) => (
              <a
                key={tag}
                href={`https://instagram.com/explore/tags/${tag.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-white font-nunito font-bold text-[11px] hover:bg-white/25 transition-colors"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>

        {/* Instagram Grid - Photo placeholders */}
        <div className={`grid grid-cols-3 md:grid-cols-6 gap-2 transition-all duration-700 delay-200 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {[
            { img: '/assets/gallery-1.jpg', likes: '234', comments: '18' },
            { img: '/assets/gallery-3.jpg', likes: '189', comments: '12' },
            { img: '/assets/menu-brisket-platter.jpg', likes: '312', comments: '24' },
            { img: '/assets/gallery-11.jpg', likes: '456', comments: '32' },
            { img: '/assets/gallery-5.jpg', likes: '278', comments: '21' },
            { img: '/assets/matcha-featured.jpg', likes: '198', comments: '15' },
          ].map((item, i) => (
            <a
              key={i}
              href="https://instagram.com/kozi.coffee"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-[#E8DCCB]/20"
            >
              <img
                src={item.img}
                alt={`KOZI Instagram ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#D84A3A]/70 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="flex items-center gap-1 text-white font-nunito font-bold text-[11px]">
                  <Heart size={12} className="fill-white" /> {item.likes}
                </span>
                <span className="flex items-center gap-1 text-white font-nunito font-bold text-[11px]">
                  <MessageCircle size={12} /> {item.comments}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-8 transition-all duration-700 delay-400 ${cV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <a
            href="https://instagram.com/kozi.coffee"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#E8DCCB] text-[#5A3A2B] font-nunito font-bold text-[12px] rounded-full hover:border-[#D84A3A] hover:text-[#D84A3A] transition-all duration-300 shadow-sm"
          >
            <Instagram size={14} />
            Follow @kozi.coffee
            <ExternalLink size={11} className="text-[#A89E98]" />
          </a>
        </div>
      </div>
    </section>
  );
}
