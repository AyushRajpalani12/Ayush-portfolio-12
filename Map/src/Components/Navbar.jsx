import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    // Check initial theme
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => (document.body.style.overflow = "unset");
  }, [isOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
  ];

  const handleClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-20 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center text-white font-black text-xl md:text-2xl shadow-xl shadow-blue-600/30 group-hover:rotate-12 transition-all duration-500">
              A
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 md:w-4 md:h-4 bg-green-500 border-2 border-background rounded-full"></div>
          </div>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          <div className="flex items-center gap-6 lg:gap-10 text-muted">
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className="text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] hover:text-blue-600 transition-all relative group"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            {/* Active Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative w-14 lg:w-16 h-8 bg-card border border-border rounded-full flex items-center p-1 transition-all duration-500 hover:border-blue-500 group overflow-hidden"
              aria-label="Toggle Theme"
            >
              <motion.div
                animate={{ x: isDark ? (window.innerWidth >= 1024 ? 32 : 24) : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg relative z-10"
              >
                {isDark ? <Moon size={14} /> : <Sun size={14} />}
              </motion.div>
            </button>

            <a
              href="https://www.buymeacoffee.com/ayushrajpalani"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 lg:px-6 py-2.5 lg:py-3 bg-[#FFDD00] text-black rounded-xl lg:rounded-2xl font-black text-[10px] lg:text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-yellow-200/50 dark:shadow-none group"
            >
              <Coffee size={16} className="group-hover:rotate-12 transition-transform" />
              <span className="hidden lg:inline">Support</span>
            </a>

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => handleClick("#contact")}
              className="group px-6 lg:px-8 py-2.5 lg:py-3 bg-foreground text-background rounded-full font-black text-[10px] lg:text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 shadow-xl shadow-foreground/10"
            >
              <span>Talk</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="relative w-12 h-7 bg-card border border-border rounded-full flex items-center p-1 transition-all duration-500 overflow-hidden"
          >
            <motion.div
              animate={{ x: isDark ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg relative z-10"
            >
              {isDark ? <Moon size={10} /> : <Sun size={10} />}
            </motion.div>
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground p-2.5 bg-card rounded-xl hover:bg-border transition-all border border-border"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 bg-background/98 backdrop-blur-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-border">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                A
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2.5 bg-card rounded-xl text-foreground border border-border"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex flex-col gap-4 p-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(link.href);
                  }}
                  className="text-2xl font-black uppercase tracking-tight text-foreground hover:text-blue-600 transition-all border-b border-border/50 pb-4"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="mt-auto flex flex-col gap-4 p-8 border-t border-border">
              <a
                href="https://www.buymeacoffee.com/ayushrajpalani"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#FFDD00] text-black rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-yellow-200/20"
              >
                <Coffee size={20} />
                <span>Support Me</span>
              </a>
              <button
                onClick={() => handleClick("#contact")}
                className="w-full px-8 py-4 bg-foreground text-background rounded-2xl font-black text-sm uppercase tracking-widest"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
