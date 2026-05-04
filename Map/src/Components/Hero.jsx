import React from "react";
import { motion } from "framer-motion";
import { MapPin, Download, Mail, Sparkles } from "lucide-react";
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
        borderRadius: "15px",
        background: "#ffffff",
        color: "#0f172a",
        border: "1px solid #e2e8f0",
        fontWeight: "bold",
      },
    });
  };

  return (
    <section className="relative w-full min-h-screen bg-background flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden transition-colors duration-300">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 grid-background pointer-events-none"></div>
      
      {/* Soft Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs md:text-sm font-bold tracking-wide uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Available for Hire</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl lg:text-[9rem] font-black tracking-tighter leading-[0.85] text-foreground">
              AYUSH <br />
              <span className="text-gradient">RAJPALANI</span>
            </h1>
            
            <div className="space-y-4">
              <h2 className="text-lg md:text-3xl font-semibold text-muted flex items-center justify-center lg:justify-start gap-3">
                Full-Stack <span className="text-blue-600 dark:text-blue-400">MERN</span> Developer
              </h2>
              
              <p className="text-sm md:text-xl text-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Transforming complex ideas into <span className="text-foreground font-black">scalable</span>, 
                high-performance digital experiences. Specializing in modern web 
                architectures and seamless user interfaces.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-row gap-3 justify-center lg:justify-start w-full"
          >
            <button
              onClick={handleHireMe}
              className="flex-1 sm:flex-none px-4 md:px-10 py-3.5 md:py-5 bg-foreground text-background hover:bg-blue-600 hover:text-white rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 md:gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-blue-900/10 group text-[10px] sm:text-base"
            >
              <Mail className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform" />
              <span>Collaborate</span>
            </button>
            <a
              href={resumePDF}
              download
              className="flex-1 sm:flex-none px-4 md:px-10 py-3.5 md:py-5 bg-card hover:bg-border border border-border text-foreground rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 md:gap-3 transition-all hover:scale-[1.02] shadow-sm text-[10px] sm:text-base"
            >
              <Download className="w-4 h-4 md:w-5 md:h-5" />
              <span>Resume</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-row items-center justify-center lg:justify-start gap-4 sm:gap-12 text-muted text-[8px] md:text-xs font-black tracking-[0.1em] sm:tracking-[0.2em] uppercase w-full"
          >
            <div className="flex items-center gap-2 group">
              <div className="hidden sm:block w-8 h-[1px] bg-border group-hover:w-12 group-hover:bg-blue-600 transition-all"></div>
              <span>9+ Months Exp</span>
            </div>
            <div className="flex items-center gap-2 group">
              <div className="hidden sm:block w-8 h-[1px] bg-border group-hover:w-12 group-hover:bg-blue-600 transition-all"></div>
              <span>4+ Live Projects</span>
            </div>
          </motion.div>
        </div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative group">
            <div className="absolute -inset-10 bg-blue-500/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"></div>
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-3xl p-2 bg-card border border-border overflow-hidden shadow-2xl transition-all duration-500">
              <img
                src={profileImg}
                alt="Ayush Rajpalani"
                loading="eager"
                className="w-full h-full object-cover rounded-2xl transition-all duration-500"
              />
              
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 bg-card border border-border p-4 md:p-6 shadow-2xl rounded-2xl"
              >
                <p className="text-2xl md:text-4xl font-black text-blue-600 dark:text-blue-400 leading-none">9+</p>
                <p className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] font-black text-muted mt-1 md:mt-2">
                  Months Exp
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
