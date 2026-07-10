import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/animations';
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { useState, useRef } from 'react';

export default function ContactFormMap() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;
    
    setIsSubmitting(true);
    setResult("Sending...");
    
    const formData = new FormData(formRef.current);
    formData.append("access_key", "d9690ad8-21c0-45d4-8999-c54a3c877a6b");
    formData.append("from_name", "Lal Ded Award Website Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      console.log("Web3Forms Response:", data);
      
      if (data.success) {
        setResult("Success!");
        formRef.current.reset();
        setTimeout(() => setResult(""), 5000);
      } else {
        setResult(`Error: ${data.message || "Unknown error"}`);
        setTimeout(() => setResult(""), 5000);
      }
    } catch (error: any) {
      console.error("Web3Forms Catch Error:", error);
      setResult(`Error: ${error?.message || "Failed to submit"}`);
      setTimeout(() => setResult(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 bg-[#FBF8F1]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* FIND US */}
          <motion.div 
            className="bg-[#F3EFE9] border border-[var(--gold)]/30 rounded-xl p-8 lg:p-12 shadow-sm flex flex-col"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="text-center mb-8">
              <h3 className="font-heading text-sm tracking-widest uppercase font-semibold text-[var(--primary)] mb-4">
                Find Us
              </h3>
              <div className="flex items-center justify-center gap-4 opacity-60">
                <div className="h-px w-12 bg-[var(--gold)]"></div>
                <div className="w-1.5 h-1.5 rounded-full border border-[var(--gold)] bg-[var(--gold)]"></div>
                <div className="h-px w-12 bg-[var(--gold)]"></div>
              </div>
            </div>

            <div className="w-full h-[400px] rounded-lg overflow-hidden border border-[var(--border)] relative bg-gray-200">
               {/* Embed Google Map iframe pointing to Srinagar Tagore Hall as requested in design */}
               <iframe 
                 src="https://maps.google.com/maps?q=Tagore%20Hall,%203R75%2BQ2W,%20Iqbal%20Park,%20Wazir%20Bagh,%20Srinagar,%20Jammu%20and%20Kashmir%20190008&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen={false} 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 title="Tagore Hall, Srinagar Map"
               ></iframe>
            </div>
          </motion.div>

          {/* SEND US A MESSAGE */}
          <motion.div 
            className="bg-[#F3EFE9] border border-[var(--gold)]/30 rounded-xl p-8 lg:p-12 shadow-sm flex flex-col"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="text-center mb-8">
              <h3 className="font-heading text-sm tracking-widest uppercase font-semibold text-[var(--primary)] mb-4">
                Send Us A Message
              </h3>
              <div className="flex items-center justify-center gap-4 opacity-60">
                <div className="h-px w-12 bg-[var(--gold)]"></div>
                <div className="w-1.5 h-1.5 rounded-full border border-[var(--gold)] bg-[var(--gold)]"></div>
                <div className="h-px w-12 bg-[var(--gold)]"></div>
              </div>
            </div>

            <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  required
                  className="w-full bg-[#FBF8F1] border border-[var(--border)] rounded-md px-4 py-3 text-[11px] font-body text-[var(--text)] placeholder-[var(--text)]/50 focus:outline-none focus:border-[var(--gold)] transition-colors"
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address" 
                  required
                  className="w-full bg-[#FBF8F1] border border-[var(--border)] rounded-md px-4 py-3 text-[11px] font-body text-[var(--text)] placeholder-[var(--text)]/50 focus:outline-none focus:border-[var(--gold)] transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number" 
                  className="w-full bg-[#FBF8F1] border border-[var(--border)] rounded-md px-4 py-3 text-[11px] font-body text-[var(--text)] placeholder-[var(--text)]/50 focus:outline-none focus:border-[var(--gold)] transition-colors"
                />
                <input 
                  type="text" 
                  name="subject"
                  placeholder="Subject" 
                  className="w-full bg-[#FBF8F1] border border-[var(--border)] rounded-md px-4 py-3 text-[11px] font-body text-[var(--text)] placeholder-[var(--text)]/50 focus:outline-none focus:border-[var(--gold)] transition-colors"
                />
              </div>
              
              <textarea 
                name="message"
                placeholder="Your Message" 
                rows={6}
                required
                className="w-full bg-[#FBF8F1] border border-[var(--border)] rounded-md px-4 py-3 text-[11px] font-body text-[var(--text)] placeholder-[var(--text)]/50 focus:outline-none focus:border-[var(--gold)] transition-colors resize-none flex-1"
              ></textarea>

              <div className="flex items-center gap-4 mt-2">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#410810] text-white px-8 py-3 rounded-none uppercase tracking-widest text-[10px] font-semibold hover:bg-[var(--gold)] transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} {!isSubmitting && <FaPaperPlane />}
                </button>

                {result === "Success!" && (
                  <span className="text-green-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <FaCheckCircle /> Message Sent
                  </span>
                )}
                {result.startsWith("Error") && (
                  <span className="text-red-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <FaExclamationCircle /> {result === "Error" ? "Failed to send" : result}
                  </span>
                )}
              </div>
            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
