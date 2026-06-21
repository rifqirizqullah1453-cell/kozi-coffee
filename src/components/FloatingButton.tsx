import { MessageCircle } from 'lucide-react';

export default function FloatingButton() {
  return (
    <a
      href="https://wa.me/6281123456789"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 w-12 h-12 md:w-14 md:h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} className="text-white fill-white" />
      <span className="absolute right-16 bg-kozi-brown text-white text-xs font-nunito font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Chat on WhatsApp
      </span>
      <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-kozi-red rounded-full border-2 border-kozi-offwhite" />
    </a>
  );
}
