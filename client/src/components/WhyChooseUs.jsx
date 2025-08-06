import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Custom Design",
    desc: "We craft visually stunning, brand-aligned websites tailored to your business goals.",
    icon: "🎨",
  },
  {
    title: "Speed & Performance",
    desc: "Fast loading times and top-tier optimization to ensure your site runs smoothly.",
    icon: "⚡",
  },
  {
    title: "Mobile Friendly",
    desc: "Every site we build is fully responsive and looks amazing on all devices.",
    icon: "📱",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white dark:bg-gray-900 py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-extrabold text-gray-800 dark:text-white mb-6"
        >
          Why Choose <span className="text-blue-600">ME COMBINED</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12"
        >
          We don’t just build websites — we create digital experiences that drive growth, attract customers, and build trust.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.2 }}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transform hover:-translate-y-1 transition-all border border-gray-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
