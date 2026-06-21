import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { DecoKeyframes, Ring, CoffeeBeanSVG, GradientBlob } from '@/components/Decorations';
import { Fuji, Enso, Tsuru, JKey } from '@/components/JapaneseMotifs';

gsap.registerPlugin(ScrollTrigger);

const info = [
  { icon: Clock, label: 'Opening Hours', value: 'Mon - Sun: 08:00 - 23:00' },
  { icon: Phone, label: 'Phone', value: '+62 811-2345-6789' },
];

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loc-el', {
        opacity: 0, y: 30, duration: 0.6, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
        <section ref={sectionRef} id="location" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <JKey />
      <Fuji s={75} t="3%" r="2%" c="#D84A3A" />
      <Enso s={60} b="10%" l="2%" c="#5A3A2B" d={6.7} />
      <Tsuru s={48} t="50%" r="3%" c="#D4A017" rot={-12} d={9.1} />
      <DecoKeyframes />
      <Ring size={240} top="-8%" right="-6%" opacity={0.05} />
      <Ring size={140} bottom="10%" left="-5%" color="#5A3A2B" opacity={0.04} />
      <CoffeeBeanSVG size={24} top="20%" right="8%" rotate={40} />
      <CoffeeBeanSVG size={18} bottom="30%" left="12%" color="#5A3A2B" opacity={0.05} rotate={-25} />
      <GradientBlob top="40%" right="-15%" size={350} opacity={0.02} />
      {/* Background decorations */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <span className="loc-el inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3">Find Us</span>
          <h2 className="loc-el font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl mb-4">Visit KOZI Coffee</h2>
          <p className="loc-el font-inter text-[#7A6B63] text-sm max-w-[400px] mx-auto">Located in the heart of Bandung, ready to welcome you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="loc-el bg-[#FAF8F4] rounded-2xl p-6 border border-[#E8DCCB]/20">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#D84A3A]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-[#D84A3A]" />
                </div>
                <div>
                  <h4 className="font-nunito font-bold text-sm text-[#5A3A2B] mb-1">Address</h4>
                  <p className="font-inter text-[#7A6B63] text-sm leading-relaxed">
                    Jl. Dipati Ukur No.108<br />Cibeunying Kaler, Bandung<br />Jawa Barat 40132
                  </p>
                </div>
              </div>
            </div>

            {info.map((f, i) => (
              <div key={i} className="loc-el bg-[#FAF8F4] rounded-2xl p-5 border border-[#E8DCCB]/20 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                  <f.icon size={18} className="text-[#D84A3A]" />
                </div>
                <div>
                  <h4 className="font-nunito font-bold text-[11px] text-[#5A3A2B] uppercase tracking-wider">{f.label}</h4>
                  <p className="font-inter text-[#7A6B63] text-sm">{f.value}</p>
                </div>
              </div>
            ))}

            <div className="loc-el flex flex-col sm:flex-row gap-3 pt-2">
              <MagneticButton onClick={() => window.open('https://maps.google.com/?q=-6.898163,107.6133243', '_blank')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D84A3A] text-white font-nunito font-bold text-sm rounded-full hover:bg-[#C04335] transition-colors shadow-sm">
                <MapPin size={16} /> Open in Maps
              </MagneticButton>
              <MagneticButton onClick={() => window.open('https://wa.me/6281123456789', '_blank')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-[#5A3A2B] text-[#5A3A2B] font-nunito font-bold text-sm rounded-full hover:border-[#D84A3A] hover:text-[#D84A3A] transition-colors bg-white">
                <MessageCircle size={16} /> WhatsApp
              </MagneticButton>
            </div>
          </div>

          <div className="loc-el lg:col-span-3 rounded-2xl overflow-hidden border border-[#E8DCCB]/20 shadow-sm h-[400px] lg:h-auto min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0!2d107.6133243!3d-6.898163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e77190fdd037%3A0x5ebb5f9ac87360cf!2sKOZI%20Coffee%20Dipatiukur!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%" height="100%" style={{ border: 0, minHeight: '400px' }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="KOZI Coffee Dipatiukur Location" />
          </div>
        </div>
      </div>
    </section>
  );
}
