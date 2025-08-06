import React from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white px-6 py-20 flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-wide animate-slide-up">
            About <span className="text-yellow-300">ME COMBINED</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed animate-fade-in delay-200">
            At ME COMBINED, we specialize in building powerful, modern, and responsive business websites. 
            Our mission is to deliver high-quality digital solutions that help you grow your brand online.
          </p>

          <div className="mt-10 grid md:grid-cols-2 gap-8 text-left">
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500">
              <h3 className="text-2xl font-semibold text-yellow-300 mb-2">Our Vision</h3>
              <p className="text-white/80">
                To empower businesses with creative and modern digital experiences that engage users and grow revenue.
              </p>
            </div>
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500">
              <h3 className="text-2xl font-semibold text-yellow-300 mb-2">Our Services</h3>
              <p className="text-white/80">
                We offer custom website design, web development, SEO optimization, and business branding solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
