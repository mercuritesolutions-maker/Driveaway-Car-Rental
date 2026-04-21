import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Phone, X, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 md:bottom-8 right-6 z-40 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col items-end gap-3 mb-2"
          >
            {/* Phone Call Button */}
            <motion.a
              href="tel:+630000000000"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-white text-brand-secondary px-4 py-3 rounded-2xl shadow-xl border border-gray-100 font-bold group"
            >
              <span className="text-sm group-hover:text-brand-primary transition-colors">Call +63 000 000 0000</span>
              <div className="w-10 h-10 bg-brand-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-brand-accent/20">
                <Phone size={20} />
              </div>
            </motion.a>

            {/* Messenger Button */}
            <motion.a
              href="https://www.facebook.com/messages/t/61570400559695/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-white text-brand-secondary px-4 py-3 rounded-2xl shadow-xl border border-gray-100 font-bold group"
            >
              <span className="text-sm group-hover:text-brand-primary transition-colors">Chat on Messenger</span>
              <div className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
                <MessageCircle size={20} />
              </div>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
          isOpen ? "bg-brand-secondary text-white rotate-90" : "bg-brand-primary text-white animate-pulse-slow shadow-brand-primary/40"
        }`}
      >
        {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
        {!isOpen && (
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-brand-accent rounded-full flex items-center justify-center text-[10px] font-bold text-brand-secondary border-2 border-white">
            !
          </span>
        )}
      </motion.button>
    </div>
  );
}
