import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const services = [
  {
    title: "Custom Website Design",
    description: "We craft stunning, responsive websites tailored to your brand and goals.",
  },
  {
    title: "E-Commerce Solutions",
    description: "Start selling online with fast, secure, and scalable shop platforms.",
  },
  {
    title: "Portfolio Websites",
    description: "Present your work with stylish and professional portfolio websites.",
  },
  {
    title: "SEO Optimization",
    description: "Boost your site visibility and attract more customers through Google.",
  },
  {
    title: "Maintenance & Support",
    description: "We offer ongoing site updates, security checks, and technical support.",
  },
  {
    title: "Business Email & Hosting",
    description: "Professional email setup and reliable hosting for your business site.",
  },
];

const Services = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.remove("opacity-0", "translate-y-10");
        card.classList.add("opacity-100", "translate-y-0");
      }, index * 150);
    });
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-indigo-800 via-purple-800 to-pink-700 text-white pt-24 pb-12 px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold shimmer-text">
            ME COMBINED SERVICES
          </h1>
          <p className="text-lg md:text-xl mt-4 max-w-2xl mx-auto text-white/90">
            We provide complete website solutions for modern businesses.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg transform transition-all duration-500 opacity-0 translate-y-10 hover:scale-105 hover:shadow-2xl"
            >
              <h3 className="text-2xl font-semibold text-yellow-300 mb-2">
                {service.title}
              </h3>
              <p className="text-white/90 mb-4">{service.description}</p>
              <Link
                to="/contact"
                className="inline-block bg-yellow-400 text-indigo-900 font-semibold px-4 py-2 rounded hover:bg-yellow-300 transition-colors no-underline"
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Services;
