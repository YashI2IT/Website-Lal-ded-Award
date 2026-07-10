import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/animations';

export default function NewsUpdates() {
  // Resolved canonical URLs so Facebook Embedded Player actually works
  const videoLinks = [
    "https://www.facebook.com/reel/2072487190310036/",
    "https://www.facebook.com/story.php?story_fbid=1603830518419879&id=100063788392364",
    "https://www.facebook.com/story.php?story_fbid=1056560570229788&id=100064100469742",
    "https://www.facebook.com/story.php?story_fbid=992926173521349&id=100084119270609",
    "https://www.facebook.com/story.php?story_fbid=1476590724513412&id=100064874943145",
    "https://www.facebook.com/story.php?story_fbid=1440567431423259&id=100064100469742"
  ];

  return (
    <section className="py-16 bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
        <motion.div 
          className="mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="text-[var(--primary)] font-heading text-xl mb-2 block">Latest</span>
          <h2 className="text-[var(--gold)] font-heading text-4xl md:text-5xl font-normal mb-6">
            News & Updates
          </h2>
          <div className="flex items-center justify-center gap-4 opacity-60">
            <div className="h-px w-16 bg-[var(--gold)]"></div>
            <div className="w-2 h-2 rounded-full border border-[var(--gold)]"></div>
            <div className="h-px w-16 bg-[var(--gold)]"></div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-[#FBF8F1] border border-[var(--border)] rounded-3xl p-8 md:p-12 shadow-sm"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="text-[10px] uppercase tracking-widest text-[var(--gold)] font-bold mb-4 block">Recent Event</span>
          <h3 className="text-2xl md:text-3xl text-[var(--primary)] font-heading leading-snug mb-6 max-w-3xl mx-auto">
            Book Launch & Lal Ded International Literary Awards Announced in Srinagar
          </h3>


          {/* Infinite Auto-Sliding Marquee */}
          <div 
            className="relative overflow-hidden w-full py-6 mt-8 group"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)'
            }}
          >
            <div className="flex gap-6 w-max animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused]">
              {[...videoLinks, ...videoLinks].map((link, idx) => {
                // Determine if it's a reel or a story to use the correct Facebook plugin
                const isReel = link.includes('/reel/');
                const embedUrl = isReel 
                  ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(link)}&show_text=false&width=320`
                  : `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(link)}&show_text=false&width=320`;

                return (
                  <div 
                    key={idx} 
                    className="w-[300px] sm:w-[350px] shrink-0 bg-black rounded-xl overflow-hidden shadow-xl border border-[var(--border)] relative aspect-video flex items-center justify-center pointer-events-auto"
                  >
                    <iframe 
                      src={embedUrl}
                      className="absolute top-0 left-0 w-full h-full opacity-90 hover:opacity-100 transition-opacity duration-300"
                      style={{ border: 'none', overflow: 'hidden' }}
                      scrolling="no"
                      frameBorder="0"
                      allowFullScreen={true}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      title={`Facebook Content ${idx + 1}`}
                    ></iframe>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
