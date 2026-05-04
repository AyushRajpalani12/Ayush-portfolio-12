import React, { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="h-screen">
      {/* Header / Navbar */}
      <header>
        <nav className="bg-black text-white flex items-center justify-between px-6 h-16">
          <motion.h3
            className="text-xl font-bold"
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            My Website
          </motion.h3>

          {/* Hamburger button */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={
                  isOpen
                    ? "M6 18L18 6M6 6l12 12" // X icon
                    : "M4 6h16M4 12h16M4 18h16" // Hamburger
                }
              />
            </svg>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-gray-400">Home</a>
            <a href="#about" className="hover:text-gray-400">About</a>
            <a href="#services" className="hover:text-gray-400">Services</a>
            <a href="#map" className="hover:text-gray-400">Map</a>
            <a href="#contact" className="hover:text-gray-400">Contact</a>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="md:hidden bg-black text-white flex flex-col items-center space-y-4 py-4"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <a href="#home" className="hover:text-gray-400">Home</a>
            <a href="#about" className="hover:text-gray-400">About</a>
            <a href="#services" className="hover:text-gray-400">Services</a>
            <a href="#map" className="hover:text-gray-400">Map</a>
            <a href="#contact" className="hover:text-gray-400">Contact</a>
          </motion.div>
        )}
      </header>

     

      {/* Hero Section */}
      <motion.section

        id="home"
        className="bg-gray-100 text-center py-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
          <div className="w-full">
    <img
      src="" 
      alt="Header Banner"
      className="w-full h-48 object-cover"
    />
  </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {/* Welcome to My Website */}
          {/* <img src="https://www.pinterest.com/pin/wallpaper--16958936095666562/" alt="" /> */}
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-6">
          {/* Build responsive websites easily with React & Tailwind CSS */}
        </p>
        <motion.button
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button>
      </motion.section>

      {/* Features Section */}
      <section
        id="about"
        className="py-16 px-6 grid gap-8 md:grid-cols-3 text-center"
      >
        {[
          { title: "Fast", desc: "Super fast development with React + Vite." },
          { title: "Responsive", desc: "Looks great on all screen sizes." },
          { title: "Customizable", desc: "Easily extend and customize components." },
        ].map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-2">{feature.title}</h2>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Map Section */}
      <motion.section
        id="map"
        className="py-16 px-6 bg-gray-100 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-6">Find Us</h2>
        <div className="w-full h-96 max-w-4xl mx-auto rounded-lg overflow-hidden shadow-lg">
          <iframe
            title="Google Map"
            // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0190586215663!2d-122.4194152846816!3d37.77492977975964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808581534d8c0ff3%3A0x9af8e99f4b6e7d0!2sSan%20Francisco%20City%20Hall!5e0!3m2!1sen!2sus!4v1616447359589!5m2!1sen!2sus"
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.320605823063!2d75.83687017489102!3d26.797918365015345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc9baf21ccb87%3A0xbc9889f9ef6b234b!2sJhelum%20Apartment!5e0!3m2!1sen!2sin!4v1756380010492!5m2!1sen!2sin" 
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            className="border-0 w-full h-full"
          ></iframe>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        id="contact"
        className="bg-black text-white text-center py-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <p>© {new Date().getFullYear()} My Website. All rights reserved.</p>
      </motion.footer>
    </div>
  );
}

export default App;
