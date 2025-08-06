import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Company Info */}
    <div>
  <h3 className="text-3xl font-bold mb-4 tracking-wide">
    <a href="http://localhost:5173/" className="text-white no-underline">ME COMBINED</a>
  </h3>
  <p className="text-sm text-gray-400 leading-relaxed">
    We craft modern, powerful business websites that attract, engage, and convert.
    Let's build your brand for the future.
  </p>
</div>

        {/* Quick Links with better style */}
        <div>
         <h4 className="text-xl font-semibold text-white mb-6">Quick Links</h4>
<ul className="grid grid-cols-2 gap-3 text-sm">
  {[
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Services", path: "/services", icon: "🛠️" },
    { name: "Portfolio", path: "/portfolio", icon: "🖼️" },
    { name: "Contact", path: "/contact", icon: "✉️" },
    { name: "About Us", path: "/about", icon: "ℹ️" },
  ].map((link, i) => (
    <li key={i} className="group list-none">
      <a
        href={link.path}
        className="block bg-gray-800 rounded-lg px-4 py-2 hover:bg-gradient-to-r hover:from-blue-600 hover:to-teal-400 transition duration-300 text-white text-center shadow-sm hover:shadow-md no-underline"
      >
        <span className="text-sm font-medium block group-hover:scale-105 transition">{link.name}</span>
        <span className="text-lg mt-1 block group-hover:scale-110 transition">{link.icon}</span>
      </a>
    </li>
  ))}
</ul>

        </div>

        {/* Social Media & Contact */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-6">Connect With Us</h4>
          <div className="flex space-x-5 mb-6">
            <a href="#" className="text-gray-400 hover:text-blue-500 transition text-xl">
              <FaFacebookF />
            </a>
            <a href="#" className="text-gray-400 hover:text-sky-400 transition text-xl">
              <FaTwitter />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition text-xl">
              <FaLinkedinIn />
            </a>
            <a href="mailto:info@mecombined.com" className="text-gray-400 hover:text-rose-400 transition text-xl">
              <FaEnvelope />
            </a>
          </div>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} ME COMBINED. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
