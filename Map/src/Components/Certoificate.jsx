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
      icon: <Award className="w-8 h-8 text-yellow-400" />,
      color: "from-yellow-400/20 to-orange-500/5",
    },
    {
      id: 2,
      title: "Professional Training Certification",
      issuer: "Digisense Infotech Pvt Ltd",
      date: "Aug 2024",
      icon: <BadgeCheck className="w-8 h-8 text-blue-400" />,
      color: "from-blue-400/20 to-cyan-500/5",
    },
    {
      id: 3,
      title: "MERN Stack Industrial Training",
      issuer: "GIP Technologies Pvt Ltd",
      date: "Mar 2025 - Sept 2025",
      icon: <Award className="w-8 h-8 text-purple-400" />,
      color: "from-purple-400/20 to-pink-500/5",
    },
    {
      id: 4,
      title: "Corporate Training & Internship",
      issuer: "KotiBox Global Technology",
      date: "Aug 2025 - Oct 2025",
      icon: <BadgeCheck className="w-8 h-8 text-cyan-400" />,
      color: "from-cyan-400/20 to-blue-500/5",
    },
  ];

  return (
    <section
      id="certificates"
      className="relative w-full py-24 bg-slate-950 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-extrabold mb-4"
          >
            Licenses & <span className="text-blue-500">Certifications</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "112px" }}
            viewport={{ once: true }}
            className="h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/[0.07] transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 bg-slate-900 rounded-2xl border border-white/5">
                  {cert.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Building2 className="w-4 h-4" />
                    <span className="font-medium">{cert.issuer}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <Calendar className="w-4 h-4" />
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
