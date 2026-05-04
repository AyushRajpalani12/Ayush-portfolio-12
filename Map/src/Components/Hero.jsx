import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Download, Mail, ChevronRight } from "lucide-react";
import profileImg from "../assets/mainimage.jpg";
import resumePDF from "../assets/myresume (1).pdf";
import toast from "react-hot-toast";

const Hero = () => {
  const handleHireMe = () => {
    const email = "rajpalaniayush72@gmail.com";
    const subject = "Hiring Inquiry: MERN Stack Developer";
    const body =
      "Hi Ayush,%0D%0A%0D%0AI came across your portfolio and would like to discuss a potential opportunity.%0D%0A%0D%0ARegards,%0D%0A";

    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${body}`;
    window.open(gmailComposeUrl, "_blank");
    toast.success("Opening Gmail...", {
      icon: "📧",
      style: {
        borderRadius: "10px",
        background: "#1e293b",
        color: "#fff",
      },
    });
  };

  return (
    <section className="relative w-full min-h-screen bg-slate-950 text-white overflow-hidden flex items-center justify-center pt-20 px-6 md:px-12 lg:px-20">
      {/* Animated Gradient Backgrounds */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold tracking-wide uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Available for Hire
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none">
              AYUSH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500">
                RAJPALANI
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-300">
              Full-Stack MERN Developer
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Crafting scalable web applications and seamless user experiences
              with the MERN stack. I turn complex problems into elegant digital
              solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={handleHireMe}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-blue-500/25"
            >
              <Mail className="w-5 h-5" />
              Hire Me
            </button>
            <a
              href={resumePDF}
              download
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold flex items-center gap-2 transition-all hover:scale-105"
            >
              <Download className="w-5 h-5" />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-6 text-slate-500 text-sm font-medium"
          >
            <div className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-blue-500" />
              <span>9+ Months Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-blue-500" />
              <span>4+ Projects Delivered</span>
            </div>
          </motion.div>
        </div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 bg-gradient-to-tr from-blue-500 to-cyan-500 shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-950">
                <img
                  src={profileImg}
                  alt="Ayush Rajpalani"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>

            {/* Floating Experience Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-slate-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl"
            >
              <p className="text-3xl font-black text-blue-400">9+</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                Months Exp
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Location Badge */}
      <div className="absolute top-10 right-10 flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
        <MapPin className="w-4 h-4 text-blue-400" />
        <span className="text-sm font-medium">Jaipur, India</span>
      </div>
    </section>
  );
};

export default Hero;
