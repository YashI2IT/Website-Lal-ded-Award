import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';

export default function TermsConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#FBF8F1] min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        <Link to="/" className="inline-flex items-center gap-2 text-[var(--primary)] hover:text-[var(--gold)] transition-colors mb-12 font-heading tracking-wider text-sm font-semibold uppercase">
          <FaArrowLeft /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-[var(--primary)] mb-8">
            Terms & Conditions
          </h1>
          <div className="h-px w-24 bg-[var(--gold)] mb-12"></div>

          <div className="prose prose-lg max-w-none text-[var(--text)]/80 prose-headings:text-[var(--primary)] prose-headings:font-heading prose-a:text-[var(--gold)] prose-strong:text-[var(--primary)]">
            <p className="italic">Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Lal Ded International Awards website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
            </p>

            <h2>2. Provision of Services</h2>
            <p>
              You agree and acknowledge that the Lal Ded International Awards is entitled to modify, improve or discontinue any of its services at its sole discretion and without notice to you even if it may result in you being prevented from accessing any information contained in it.
            </p>

            <h2>3. Proprietary Rights</h2>
            <p>
              You acknowledge and agree that the Lal Ded International Awards website may contain proprietary and confidential information including trademarks, service marks and patents protected by intellectual property laws and international intellectual property treaties. Our content may not be sold, reproduced, or distributed without our written permission.
            </p>

            <h2>4. Submitted Content</h2>
            <p>
              When you submit content to the Lal Ded International Awards website (such as contact forms or nomination details), you simultaneously grant us an irrevocable, worldwide, royalty-free license to publish, display, modify, distribute and syndicate your content worldwide within the scope of our operational needs.
            </p>

            <h2>5. Termination of Agreement</h2>
            <p>
              The Terms of this agreement will continue to apply in perpetuity until terminated by either party without notice at any time for any reason. Terms that are to continue in perpetuity shall be unaffected by the termination of this agreement.
            </p>

            <h2>6. Contact Information</h2>
            <p>
              If you have any questions regarding our Terms and Conditions, please contact us at <strong>info@laldedawards.org</strong>.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
