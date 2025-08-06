import React from 'react';
import { motion } from 'framer-motion';

function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 drop-shadow-lg"
        >
          We Build Stunning Modern Business Websites
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-lg md:text-xl text-white/90 mb-8"
        >
          Elevate your online presence with a fast, professional, and mobile-friendly design built to convert visitors into clients.
        </motion.p>

        <motion.a
          href="contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="no-underline inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-blue-50 transition"
        >
          Get Started Today
        </motion.a>
      </div>

      {/* Background floating circles */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute w-40 h-40 bg-white/10 rounded-full top-10 left-10 animate-pulse"></div>
        <div className="absolute w-32 h-32 bg-white/10 rounded-full bottom-10 right-10 animate-ping"></div>
      </div>
    </section>
  );
}

export default HeroSection;
