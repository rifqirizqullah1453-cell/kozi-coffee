import { useRef, useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Sakura, Mizu, Temari, JKey } from '@/components/JapaneseMotifs';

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

const images = [
  { src: '/assets/gallery-1.jpg', alt: 'Interior', caption: 'Cozy vibes' },
  { src: '/assets/gallery-3.jpg', alt: 'Latte Art', caption: 'Morning brew' },
  { src: '/assets/gallery-5.jpg', alt: 'Brisket Bowl', caption: 'Smoked brisket' },
  { src: '/assets/gallery-11.jpg', alt: 'Community', caption: 'Through friends' },
  { src: '/assets/gallery-12.jpg', alt: 'Katsu Curry', caption: 'Japanese comfort' },
  { src: '/assets/menu-kozi-flight.jpg', alt: 'Koldbrown', caption: 'Signature drink' },
  { src: '/assets/featured-ramen.jpg', alt: 'Ramen', caption: 'Hot ramen' },
  { src: '/assets/menu-brisket-platter.jpg', alt: 'Brisket Rice', caption: 'Fan favorite' },
  { src: '/assets/matcha-featured.jpg', alt: 'Matcha', caption: 'Fresh matcha' },
];

const rotations = [-2, 1.5, -1, 2, -1.5, 1, -2, 1.5, -1];

export default function GallerySection() {
  const { ref: hRef, isInView: hV } = useInView(0.2);
  const { ref: gRef, isInView: gV } = useInView(0.1);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = useCallback(() => setLightbox(p => p === null ? null : p === 0 ? images.length - 1 : p - 1), []);
  const next = useCallback(() => setLightbox(p => p === null ? null : p === images.length - 1 ? 0 : p + 1), []);

  useEffect(() => {
    if (lightbox === null) return;
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(null); if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); };
    window.addEventListener('keydown', handle);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', handle); document.body.style.overflow = ''; };
  }, [lightbox, prev, next]);

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Sakura s={22} t="5%" r="3%" c="#D84A3A" rot={15} d={6.7} />
      <Mizu s={32} b="10%" l="2%" c="#5A3A2B" rot={-15} d={8.1} />
      <Temari s={36} t="50%" r="3%" c="#D4A017" rot={20} d={7.8} />
      <DecoKeyframes />
      <Ring size={220} top="10%" left="-6%" opacity={0.05} />
      <Ring size={130} bottom="15%" right="-4%" color="#5A3A2B" opacity={0.04} />
      <CoffeeBeanSVG size={26} top="8%" right="12%" rotate={25} />
      <CoffeeBeanSVG size={20} bottom="25%" left="10%" color="#5A3A2B" opacity={0.05} rotate={-35} />
      <GradientBlob bottom="10%" left="20%" size={300} color="#D4A017" opacity={0.018} />
      {/* Background decorations */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div ref={hRef} className="text-center mb-14">
          <span className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Gallery</span>
          <h2 className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4 transition-all duration-700 delay-100 ${hV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Moments at KOZI</h2>
        </div>

        <div ref={gRef} className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {images.map((img, i) => (
            <button key={i} onClick={() => setLightbox(i)}
              className={`group transition-all duration-500 ${gV ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: gV ? `${i * 80}ms` : '0ms' }}>
              <div className="bg-white p-2.5 pb-7 rounded-lg shadow-md group-hover:shadow-xl transition-all duration-400"
                style={{ transform: `rotate(${rotations[i]}deg)` }}>
                <div className="overflow-hidden rounded">
                  <img src={img.src} alt={img.alt} className="w-full h-36 md:h-48 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                </div>
                <p className="font-nunito font-bold text-[10px] text-[#A89E98] mt-2.5 text-center">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20" onClick={() => setLightbox(null)}><X size={20} /></button>
          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prev(); }}><ChevronLeft size={20} /></button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); next(); }}><ChevronRight size={20} /></button>
          <div className="bg-white p-3 pb-5 rounded-lg max-w-[85vw]">
            <img src={images[lightbox].src} alt={images[lightbox].alt} className="max-w-[80vw] max-h-[70vh] object-contain rounded" />
            <p className="font-nunito font-bold text-sm text-[#5A3A2B] mt-2 text-center">{images[lightbox].caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
