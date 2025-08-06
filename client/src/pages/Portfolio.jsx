import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer'; // ✅ import modern footer

const services = [
  {
    title: 'Business Website',
    description: 'A professional and responsive site for your company.',
  },
  {
    title: 'E-commerce',
    description: 'Online store setup with payment integration.',
  },
  {
    title: 'Portfolio Site',
    description: 'Showcase your work in a beautiful layout.',
  },
  {
    title: 'Landing Pages',
    description: 'High-converting pages for your campaigns.',
  },
];

function Portfolio() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 min-h-screen text-white flex flex-col">
      
      {/* Hero Section */}
      <section className="text-center py-20 px-4 md:px-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Our Portfolio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-lg text-white/90"
        >
          Explore some of the stunning work we've done for our clients.
        </motion.p>
      </section>

      {/* Services Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 md:px-12 pb-20">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-white text-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{service.description}</p>
            <Link
  to="/contact"
  className="inline-block bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 no-underline"
>
  Get Your Web →
</Link>

          </motion.div>
        ))}
      </div>

      {/* ✅ Footer replaced here */}
      <Footer />
    </div>
  );
}

export default Portfolio;
