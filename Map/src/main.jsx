import React, { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";
import Hero from "./Components/Hero.jsx";
import SecondSection from "./Components/SecondSection.jsx";
import Navbar from "./Components/Navbar.jsx";
import Third from "./Components/Third.jsx";
import Fourth from "./Components/Fourth.jsx";
import Fifth from "./Components/Fifth.jsx";
import Certoificate from "./Components/Certoificate.jsx";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading or wait for window load
    const handleLoad = () => {
      setTimeout(() => setIsLoading(false), 1500);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          >
            <div className="relative flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-4xl shadow-2xl shadow-blue-600/20 mb-8"
              >
                A
              </motion.div>
              <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1,
                    ease: "linear",
                  }}
                  className="w-full h-full bg-blue-600"
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-4 text-blue-600 font-black text-[10px] uppercase tracking-[0.3em]"
              >
                Loading Experience
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster position="top-center" reverseOrder={false} />
      <Navbar />
      <Hero />
      <SecondSection />
      <Third />
      <Fourth />
      <Certoificate />
      <Fifth />
    </>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
