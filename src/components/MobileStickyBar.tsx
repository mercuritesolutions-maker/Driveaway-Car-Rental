import { Phone, MessageCircle } from "lucide-react";

export default function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-gray-100 p-4 flex gap-4 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
      <a
        href="tel:+630000000000"
        className="flex-1 bg-brand-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
      >
        <Phone size={20} />
        Call Now
      </a>
      <a
        href="https://www.facebook.com/messages/t/61570400559695/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-brand-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-brand-primary/20"
      >
        <MessageCircle size={20} />
        Message
      </a>
    </div>
  );
}
