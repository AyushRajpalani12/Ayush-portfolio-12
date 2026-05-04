import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Trophy, GraduationCap, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "MERN Stack Developer",
    company: "Kotibox Global",
    companyLink: "https://kotibox.com",
    location: "Jaipur, India",
    period: "Nov 2025 - Present",
    type: "On-Role",
    description: [
      "Leading full-stack development of enterprise-grade web applications.",
      "Optimized database queries in MongoDB resulting in 40% faster load times.",
      "Architected responsive UIs for high-traffic real estate platforms.",
    ],
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    icon: Briefcase,
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: 2,
    title: "Full-Stack Intern",
    company: "Kotibox Global",
    companyLink: "https://kotibox.com",
    location: "Jaipur, India",
    period: "Aug 2025 - Oct 2025",
    type: "Internship",
    description: [
      "Developed modular frontend components for client-side dashboards.",
      "Integrated third-party REST APIs and managed state using React hooks.",
    ],
    tech: ["JavaScript", "React", "Express"],
    icon: Trophy,
    color: "from-purple-500 to-pink-600"
  },
  {
    id: 3,
    title: "MERN Stack Trainee",
    company: "GIP Technologies",
    location: "Jaipur, India",
    period: "Mar 2025 - Sept 2025",
    type: "Training",
    description: [
      "Intensive training on software development life cycle and MERN stack.",
      "Built foundational projects focusing on clean code and documentation.",
    ],
    tech: ["HTML5", "CSS3", "Git", "MERN"],
    icon: GraduationCap,
    color: "from-emerald-500 to-teal-600"
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative w-full py-32 bg-background overflow-hidden theme-transition">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-foreground theme-transition">
              Career <br className="hidden md:block" />
              <span className="text-gradient">Timeline.</span>
            </h2>
            <div className="w-16 md:w-24 h-1 bg-blue-600 rounded-full mx-auto md:mx-0"></div>
          </div>
          <p className="text-muted max-w-md font-bold uppercase tracking-widest text-[10px] md:text-xs leading-relaxed text-center md:text-left px-4 theme-transition">
            Professional milestones and the journey of continuous growth in software engineering.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 px-4 md:px-0">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative bg-card border border-border p-6 md:p-12 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start rounded-3xl md:rounded-[2.5rem] hover:bg-background hover:shadow-2xl hover:shadow-blue-900/5 hover:border-blue-100/50 theme-transition duration-500">
                
                {/* Header Info */}
                <div className="lg:w-1/3 space-y-4 md:space-y-6 w-full">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 md:p-4 bg-gradient-to-br ${exp.color} rounded-xl md:rounded-2xl shadow-lg shadow-blue-500/10 flex-shrink-0`}>
                      <exp.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-black text-foreground theme-transition">{exp.title}</h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        {exp.companyLink ? (
                          <a href={exp.companyLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1 text-sm theme-transition">
                            {exp.company} <ArrowUpRight className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-blue-600 dark:text-blue-400 font-bold text-sm theme-transition">{exp.company}</span>
                        )}
                        <span className="text-muted/30">•</span>
                        <span className="text-muted font-bold text-[10px] uppercase tracking-widest theme-transition">{exp.type}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-muted text-[10px] md:text-sm font-bold theme-transition">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-2/3 space-y-6 md:y-8">
                  <ul className="space-y-3 md:space-y-4">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex gap-3 text-muted text-sm md:text-lg leading-relaxed font-medium theme-transition">
                        <span className="text-blue-600 dark:text-blue-400 font-black mt-1.5 flex-shrink-0">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {exp.tech.map((t, i) => (
                      <span key={i} className="px-3 md:px-5 py-1.5 md:py-2 bg-background border border-border rounded-lg md:rounded-xl text-[8px] md:text-xs font-black text-muted uppercase tracking-widest group-hover:border-blue-200/50 theme-transition">
                        {t}
                      </span>
                    ))}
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

export default Experience;
