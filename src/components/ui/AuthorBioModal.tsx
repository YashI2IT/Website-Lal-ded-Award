import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { useEffect } from 'react';

interface AuthorBioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthorBioModal({ isOpen, onClose }: AuthorBioModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          ></motion.div>
          
          {/* Modal Content Wrapper */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="bg-[#FFFDF8] w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl shadow-2xl relative z-10 border border-[var(--border)] overflow-hidden"
          >
            {/* Close Button (Fixed relative to modal wrapper) */}
            <button 
              onClick={onClose}
              className="absolute top-5 right-5 md:top-8 md:right-8 p-3 rounded-full bg-[var(--border)]/30 hover:bg-[var(--gold)] hover:text-white transition-all z-20 shadow-sm"
              aria-label="Close modal"
            >
              <FaTimes className="text-xl" />
            </button>
            
            {/* Scrollable Inner Content */}
            <div 
              className="overflow-y-auto flex-1 min-h-0 w-full p-8 md:p-12 lg:p-16 custom-scrollbar"
              data-lenis-prevent="true"
            >
              {/* Header */}
              <div className="mb-10 border-b border-[var(--gold)]/30 pb-6 pr-12">
                <h2 className="text-5xl md:text-6xl text-[var(--gold)] font-heading italic mb-3 tracking-wide">
                  Dr Vaidehi Taman
                </h2>
                <p className="text-lg md:text-xl text-[var(--primary)] font-heading italic">
                  Editor, Author, Philanthropist, & TEDx Speaker
                </p>
              </div>
              
              {/* Two Column Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-[var(--text)]/90 leading-[1.8] font-body text-sm md:text-[15px]">
                <div className="space-y-6">
                  <p>
                    <strong className="text-[var(--gold)]">Dr. Vaidehi Taman</strong> is a distinguished journalist, author, social entrepreneur, ethical hacker, and spiritual thinker whose work reflects an extraordinary blend of intellect, courage, and social commitment.
                  </p>
                  <p>
                    As the Founder Editor of <em>Afternoon</em> and <em>The Democracy</em>, she has dedicated more than two decades to fearless and ethical journalism, establishing herself as a respected voice in independent media. Her contributions to reputed publications including <em>The Times of India</em>, <em>The Free Press Journal</em>, and <em>Sunday Observer</em> have left a lasting impact on the field of journalism.
                  </p>
                  <p>
                    A mentor to numerous aspiring journalists, <strong className="text-[var(--gold)]">Dr. Vaidehi Taman</strong> has played a significant role in nurturing young talent and encouraging fearless, value-based journalism. She is also the founder of the prestigious <em>Newsmakers Achievers Awards</em>, a platform recognized across the country for honoring excellence from diverse walks of life without sponsorship-driven influence, preserving the dignity and authenticity of recognition.
                  </p>
                  <p>
                    Over the years, several eminent personalities, including Bal Thackeray and Lata Mangeshkar, have been honored through this distinguished platform.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <p>
                    A medical graduate with internationally recognized certifications in ethical hacking, penetration testing, and blockchain technology, <strong className="text-[var(--gold)]">Dr. Vaidehi Taman</strong> represents a rare confluence of traditional wisdom and modern technological expertise. She holds prestigious credentials including <strong className="text-[var(--primary)]">OSCP</strong> from Offensive Security and <strong className="text-[var(--primary)]">CEH</strong> and <strong className="text-[var(--primary)]">CPENT AI</strong> certifications from <strong className="text-[var(--gold)]">EC-Council</strong>.
                  </p>
                  <p>
                    An acclaimed author of several impactful books including <em>Monastic Life: Inspiring Tales of Embracing Monkhood</em> and <em>Reclaiming Bharat: Veer Savarkar's Vision</em>, she has inspired readers through her writings on spirituality, culture, society, and nationalism.
                  </p>
                  <p>
                    Through the <em>Ved Shastra Research Foundation</em> and <em>Ved Aarogyam Panchakarma Centres</em>, she continues to work tirelessly for the preservation of Vedic knowledge, holistic wellness, and youth rehabilitation through spiritual and social initiatives. Recognized globally for her remarkable contributions, she has been featured in <strong>Forbes</strong>, received an honorable mention in the <em>World Book of Records</em>, and is also a celebrated TEDx speaker.
                  </p>
                  <p>
                    <strong className="text-[var(--gold)]">Dr. Vaidehi Taman's</strong> inspiring journey stands as a powerful testament to fearless journalism, compassionate service, spiritual depth, intellectual versatility, and transformative leadership.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
