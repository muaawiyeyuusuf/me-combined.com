import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-xl fixed top-0 w-full z-50 transition-all duration-500 ease-in-out">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="no-underline text-2xl font-bold tracking-wider hover:scale-105 transition-transform duration-300 no-unddrline text-white"
        >
          ME COMBINED
        </Link>

        {/* Hamburger Icon */}
        <button onClick={toggleMenu} className="md:hidden text-white">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 font-medium text-lg text-white">
          <NavLink to="/" label="Home" />
          <NavLink to="/services" label="Services" />
          <NavLink to="/portfolio" label="Portfolio" />
          <NavLink to="/contact" label="Contact" />
          <NavLink to="/about" label="About" />
        </nav>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav className="md:hidden bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-600 py-4 px-4 space-y-4 text-center">
          <NavLink to="/" label="Home" onClick={toggleMenu} />
          <NavLink to="/services" label="Services" onClick={toggleMenu} />
          <NavLink to="/portfolio" label="Portfolio" onClick={toggleMenu} />
          <NavLink to="/contact" label="Contact" onClick={toggleMenu} />
          <NavLink to="/about" label="About" onClick={toggleMenu} />
        </nav>
      )}
    </header>
  );
};

const NavLink = ({ to, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block hover:text-yellow-300 transition-colors duration-300 text-lg no-underline"
  >
    {label}
  </Link>
);

export default Navbar;
