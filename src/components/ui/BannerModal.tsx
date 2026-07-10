import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

export default function BannerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Slight delay so it doesn't jarringly pop up before page paints
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative z-10 mx-auto w-auto max-w-[95vw] bg-black shadow-2xl rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Attached Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 z-20 bg-black/60 hover:bg-black text-white rounded-full p-2 backdrop-blur-sm transition-colors shadow-lg cursor-pointer"
              aria-label="Close Announcement"
            >
              <FaTimes size={16} />
            </button>
            
            <img 
              src="/banner.png" 
              alt="Announcement Banner" 
              className="w-auto h-auto max-h-[85vh] block scale-[1.06] origin-center"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
