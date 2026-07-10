import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/animations';
import AuthorBioModal from '../ui/AuthorBioModal';

export default function BookLaunch() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="section-padding bg-[var(--background)] border-b border-[var(--border)] overflow-hidden relative">

      {/* Decorative Blur */}
      <div className="absolute -left-[10%] top-[20%] w-[40%] h-[40%] bg-[var(--gold)] opacity-[0.03] rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Left: Images */}
          <div className="w-full lg:w-5/12 flex items-center justify-center relative perspective-[1200px]">
            <motion.div
              className="w-56 md:w-72 relative z-10 group"
              initial={{ opacity: 0, y: 30, rotateX: 10, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* 3D Container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="relative transition-transform duration-700 ease-out group-hover:rotate-y-[-10deg] group-hover:rotate-x-[5deg] group-hover:scale-105"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/Screenshot 2026-07-10 132306.png"
                  alt="Lal Ded: The Mother of Kashmir Book Cover"
                  className="w-full h-auto drop-shadow-2xl rounded-sm border border-[var(--gold)]/20"
                />

                {/* Book edge simulation */}
                <div className="absolute top-0 right-full w-4 h-full bg-gray-200/90 origin-right transform rotate-y-90 translate-x-[100%] rounded-l-sm border-y border-l border-[var(--gold)]/10"></div>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute -right-4 md:-right-8 -bottom-8 w-28 md:w-36 h-28 md:h-36 rounded-full overflow-hidden border-[6px] border-[var(--background)] shadow-premium z-20"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <img
                src="/images.jpg"
                alt="Dr. Vaidehi Taman"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-7/12">
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2 variants={fadeUp} className="text-[var(--gold)] mb-4 text-xs tracking-[0.3em] uppercase font-bold">
                Official Book Launch
              </motion.h2>
              <motion.h3 variants={fadeUp} className="font-heading text-4xl md:text-5xl lg:text-6xl text-[var(--text)] mb-6 leading-[1.1]">
                Lal Ded – <br /><span className="text-[var(--primary)] italic">The Mother of Kashmir</span>
              </motion.h3>

              <motion.p variants={fadeUp} className="text-[var(--muted)] font-medium text-lg md:text-xl mb-8 italic font-heading">
                "A Journey of Wisdom, Devotion and Self-Realisation"
              </motion.p>

              <motion.div variants={fadeUp} className="h-px w-20 bg-gradient-to-r from-[var(--gold)] to-transparent mb-8"></motion.div>

              <motion.div variants={fadeUp} className="text-[var(--text)]/80 leading-relaxed mb-10 space-y-4">
                <p>
                  As a highlight of the ceremony, <strong>Dr. Vaidehi Taman's</strong> highly anticipated book on the life and teachings of Lal Ded will be officially unveiled.
                </p>
                <p>
                  This comprehensive work explores the spiritual depth of Lalleshwari, translating her profound 'Vakhs' (poetic verses) into a modern context. It serves as an essential companion for those seeking to understand the mystic poetess whose voice has resonated through Kashmiri culture for over six centuries.
                </p>
              </motion.div>

              <motion.div variants={fadeUp}>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-3 text-[var(--primary)] font-button font-bold text-sm uppercase tracking-widest hover:text-[var(--gold)] transition-colors group"
                >
                  <span className="w-12 h-px bg-[var(--primary)] group-hover:bg-[var(--gold)] group-hover:w-16 transition-all duration-500"></span>
                  READ ABOUT THE AUTHOR
                </button>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      <AuthorBioModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
