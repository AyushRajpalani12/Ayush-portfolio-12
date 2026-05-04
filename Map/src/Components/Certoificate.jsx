import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Calendar,
  Building2,
} from "lucide-react";

const Certifications = () => {
  const certificates = [
    {
      id: 1,
      title: "Full Stack MERN Development",
      issuer: "Techniest Limited",
      date: "Nov 2023",
      icon: <Award className="w-8 h-8 text-amber-600" />,
      color: "bg-amber-50",
    },
    {
      id: 2,
      title: "Professional Training Certification",
      issuer: "Digisense Infotech Pvt Ltd",
      date: "Aug 2024",
      icon: <BadgeCheck className="w-8 h-8 text-blue-600" />,
      color: "bg-blue-50",
    },
    {
      id: 3,
      title: "MERN Stack Industrial Training",
      issuer: "GIP Technologies Pvt Ltd",
      date: "Mar 2025 - Sept 2025",
      icon: <Award className="w-8 h-8 text-indigo-600" />,
      color: "bg-indigo-50",
    },
    {
      id: 4,
      title: "Corporate Training & Internship",
      issuer: "KotiBox Global Technology",
      date: "Aug 2025 - Oct 2025",
      icon: <BadgeCheck className="w-8 h-8 text-emerald-600" />,
      color: "bg-emerald-50",
    },
  ];

  return (
    <section
      id="certificates"
      className="relative w-full py-32 bg-background text-foreground overflow-hidden theme-transition"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-20 space-y-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-6xl font-black tracking-tighter theme-transition"
          >
            Licenses & <span className="text-gradient">Certifications</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4 md:px-0">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group relative p-6 md:p-8 bg-card border border-border rounded-2xl md:rounded-[2rem] hover:bg-background hover:shadow-2xl hover:shadow-blue-900/5 hover:border-blue-100/50 theme-transition duration-500"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
                <div className={`p-3 md:p-4 ${cert.color} rounded-xl md:rounded-2xl border border-white/50 shadow-sm transition-colors duration-300 flex-shrink-0`}>
                  {React.cloneElement(cert.icon, { className: "w-6 h-6 md:w-8 md:h-8" })}
                </div>
                <div className="space-y-2 md:space-y-3">
                  <h3 className="text-xl md:text-2xl font-black group-hover:text-blue-600 theme-transition">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-muted font-bold uppercase tracking-widest text-[10px] md:text-xs theme-transition">
                    <Building2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted/60 font-bold text-[10px] md:text-xs uppercase tracking-widest theme-transition">
                    <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
