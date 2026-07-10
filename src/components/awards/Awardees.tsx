import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeUp } from '../../lib/animations';
import { FaTimes } from 'react-icons/fa';

interface Awardee {
  name: string;
  category: string;
  awardName: string;
  citation: string;
  photo: string;
  bio: string;
}

export default function Awardees() {
  const [selectedAwardee, setSelectedAwardee] = useState<Awardee | null>(null);

  useEffect(() => {
    if (selectedAwardee) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [selectedAwardee]);

  const awardees: Awardee[] = [
    {
      name: "Prof. Neerja Mattoo",
      category: "Lifetime Achievement",
      awardName: "Lal Ded Lifetime Achievement Award",
      citation: "\"For her decades of work as a writer, academician, and translator.\"",
      photo: "/prof.neerjamattoo.jpg",
      bio: "Prof. Neerja Mattoo is a highly respected academician, writer, and translator who has spent her life bridging cultures and preserving Kashmir's literary heritage. She has served as a Professor of English and Principal at Government College for Women in Srinagar. Through her translations of Kashmiri poetry, including the profound Vakhs of Lal Ded, she has brought the timeless wisdom of Kashmir to a global audience. Her dedication to education and literature makes her a deserving recipient of this lifetime honour."
    },
    {
      name: "Dr. Syed Darakhshan Andrabi",
      category: "Public Service",
      awardName: "Lal Ded National Award for Public Service",
      citation: "\"For her outstanding public service and the modernization of Sufi shrines.\"",
      photo: "/Dr. Syed Darakhshan Andrabi.jpeg",
      bio: "Dr. Syed Darakhshan Andrabi serves as the Chairperson of the J&K Waqf Board and is a prominent public servant, politician, and social worker. Her tenure has been marked by significant reforms, bringing transparency and modernization to the administration of revered Sufi shrines and religious institutions across Jammu & Kashmir. Her commitment to public welfare and cultural preservation embodies the spirit of service to humanity."
    },
    {
      name: "Prof. Naseem Shafaie",
      category: "Literature",
      awardName: "Lal Ded National Award for Literature",
      citation: "\"Sahitya Akademi Award-winning poet, honoured for her profound contributions to literature.\"",
      photo: "/Prof. Naseem Shafaie.jpg",
      bio: "Prof. Naseem Shafaie is a celebrated Kashmiri poet and the first Kashmiri woman to win the prestigious Sahitya Akademi Award. Her poetry delves into themes of the human condition, womanhood, and the socio-cultural landscape of Kashmir. Through her profound and emotive writing, she has given voice to the marginalized and enriched the contemporary literary tradition of the region."
    },
    {
      name: "Dr. Sakina Akhtar",
      category: "Cultural Preservation",
      awardName: "Lal Ded Regional Award for Cultural Preservation",
      citation: "\"Author and scholar, recognized for preserving the Rishi-Sufi saint traditions.\"",
      photo: "/Dr. Sakina Akhtar.png",
      bio: "Dr. Sakina Akhtar is a dedicated scholar and author who has focused her life's work on documenting and preserving the syncretic Rishi-Sufi saint traditions of Jammu & Kashmir. Her extensive research and publications ensure that the spiritual philosophies of harmony, peace, and universal brotherhood—which form the bedrock of Kashmiri culture—are passed down to future generations."
    },
    {
      name: "Bimla Raina",
      category: "Literature",
      awardName: "Lal Ded Regional Award for Literature",
      citation: "\"Contemporary poet, celebrated for her enduring literary voice and expressions.\"",
      photo: "/Bimla Raina.jpg",
      bio: "Bimla Raina is a distinguished contemporary poet known for her powerful literary voice and evocative expressions. Her writings reflect the nuances of life, emotion, and the enduring spirit of her cultural roots. Her contribution to contemporary poetry continues to inspire readers and writers alike, adding a valuable dimension to modern literary heritage."
    }
  ];

  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <motion.div 
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-[var(--primary)] text-3xl font-heading mb-4 tracking-widest uppercase">
            Inaugural Awardees
          </h2>
          <div className="flex items-center justify-center gap-4 opacity-60">
            <div className="h-px w-16 bg-[var(--gold)]"></div>
            <div className="w-2 h-2 rounded-full border border-[var(--gold)] bg-[var(--gold)]"></div>
            <div className="h-px w-16 bg-[var(--gold)]"></div>
          </div>
          <p className="mt-6 text-[14px] text-[var(--text)]/80 max-w-2xl mx-auto">
            Honouring the distinguished recipients of the first Lal Ded International Awards 2026.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-10">
          {awardees.map((awardee, idx) => (
            <motion.div 
              key={idx}
              className="bg-[#FBF8F1] border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.666rem)]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden relative">
                <img 
                  src={awardee.photo} 
                  alt={awardee.name} 
                  className="w-full h-full object-cover object-top scale-[1.05] group-hover:scale-[1.12] transition-transform duration-500" 
                />
                <div className="absolute top-4 left-4 bg-[var(--primary)] text-white text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-sm">
                  {awardee.category}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-heading text-[var(--primary)] mb-4">{awardee.name}</h3>
                <p className="text-[13px] leading-relaxed text-[var(--text)]/70 italic mb-6 flex-1">
                  {awardee.citation}
                </p>
                <button 
                  onClick={() => setSelectedAwardee(awardee)}
                  className="border border-[var(--primary)] text-[var(--primary)] px-6 py-2 uppercase tracking-widest text-[10px] font-semibold hover:bg-[var(--primary)] hover:text-white transition-colors self-start"
                >
                  Read Full Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedAwardee && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAwardee(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#FBF8F1] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative z-10 border border-[var(--gold)]/20 custom-scrollbar"
              data-lenis-prevent="true"
            >
              <button 
                onClick={() => setSelectedAwardee(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/50 hover:bg-white border border-[var(--border)] flex items-center justify-center text-[var(--primary)] transition-colors z-20"
              >
                <FaTimes size={16} />
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-2/5 aspect-square md:aspect-auto md:min-h-full bg-gray-200 relative overflow-hidden">
                  <img 
                    src={selectedAwardee.photo} 
                    alt={selectedAwardee.name} 
                    className="w-full h-full object-cover object-top scale-[1.05]" 
                  />
                </div>
                <div className="w-full md:w-3/5 p-8 sm:p-12">
                  <span className="text-[var(--gold)] font-body text-xs font-bold tracking-widest uppercase mb-2 block">
                    {selectedAwardee.awardName}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-heading text-[var(--primary)] mb-6">
                    {selectedAwardee.name}
                  </h3>
                  
                  <div className="h-px w-16 bg-[var(--gold)] mb-8"></div>
                  
                  <p className="text-[16px] text-[var(--text)]/80 italic leading-relaxed font-heading mb-8">
                    {selectedAwardee.citation}
                  </p>

                  <div className="text-[14px] leading-relaxed text-[var(--text)]/80 space-y-4">
                    <p>{selectedAwardee.bio}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
