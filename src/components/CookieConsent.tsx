import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('kozi-cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('kozi-cookie-consent', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-3 right-3 md:left-auto md:right-4 md:w-[380px] z-[200] bg-white rounded-2xl border border-[#E8DCCB]/30 shadow-[0_8px_40px_rgba(90,58,43,0.12)] p-4 md:p-5 transition-all duration-500">
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-9 h-9 rounded-full bg-[#FDF0EF] flex items-center justify-center">
          <Cookie size={16} className="text-[#D84A3A]" />
        </div>
        <div className="flex-1">
          <h4 className="font-nunito font-bold text-[#5A3A2B] text-[13px] mb-1">
            Cookie Notice
          </h4>
          <p className="font-inter text-[#7A6B63] text-[11px] leading-relaxed mb-3">
            Kami menggunakan cookie untuk meningkatkan pengalaman browsingmu di website KOZI Coffee. Dengan melanjutkan, kamu menyetujui penggunaan cookie kami.
          </p>
          <div className="flex gap-2">
            <button
              onClick={accept}
              className="px-4 py-2 bg-[#D84A3A] text-white font-nunito font-bold text-[11px] rounded-full hover:bg-[#C04335] transition-colors"
            >
              Oke, Mengerti
            </button>
            <a
              href="#"
              className="px-4 py-2 text-[#A89E98] font-nunito font-bold text-[11px] hover:text-[#5A3A2B] transition-colors"
            >
              Pelajari Lebih
            </a>
          </div>
        </div>
        <button
          onClick={accept}
          className="shrink-0 w-6 h-6 rounded-full hover:bg-[#F5F0E8] flex items-center justify-center transition-colors"
        >
          <X size={12} className="text-[#A89E98]" />
        </button>
      </div>
    </div>
  );
}
