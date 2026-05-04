import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  Trophy,
  ExternalLink,
  GraduationCap,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "MERN Stack Developer (On-Role)",
    company: "Kotibox Global Technology",
    companyLink: "https://kotibox.com",
    location: "Jaipur, Rajasthan",
    period: "Nov 2025 - Present",
    duration: "6 Months",
    employmentType: "Full-time",
    description: [
      "Promoted to full-time role to lead the development of scalable web applications using the complete MERN stack.",
      "Developed multilingual real estate platforms and premium data-driven solutions.",
      "Engineered robust RESTful APIs and optimized web page loading performance.",
      "Crafted responsive, high-fidelity user interfaces using React.js and Tailwind CSS.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    icon: Briefcase,
  },
  {
    id: 2,
    title: "MERN Stack Developer (Intern)",
    company: "Kotibox Global Technology",
    companyLink: "https://kotibox.com",
    location: "Jaipur, Rajasthan",
    period: "Aug 2025 - Oct 2025",
    duration: "3 Months",
    employmentType: "Internship",
    description: [
      "Started as an intern, actively contributing to frontend and backend development tasks.",
      "Assisted in building responsive UI components and integrating third-party APIs.",
      "Collaborated with senior developers to deliver client projects on time.",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
    icon: Trophy,
  },
  {
    id: 3,
    title: "MERN Stack Trainee",
    company: "GIP Technologies Pvt Ltd",
    companyLink: "",
    location: "Jaipur, Rajasthan",
    period: "Mar 2025 - Sept 2025",
    duration: "7 Months",
    employmentType: "Training",
    description: [
      "Completed comprehensive training in the MERN stack ecosystem and foundational web technologies.",
      "Developed foundational skills in MongoDB, Express.js, React.js, and Node.js through hands-on projects.",
      "Learned industry best practices for version control using Git and GitHub.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub"],
    icon: GraduationCap,
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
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
            Work <span className="text-blue-500">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "112px" }}
            viewport={{ once: true }}
            className="h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/[0.07] transition-all"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 group-hover:scale-110 transition-transform">
                      <exp.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{exp.title}</h3>
                      {exp.companyLink ? (
                        <a
                          href={exp.companyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 font-semibold flex items-center gap-1 hover:underline"
                        >
                          {exp.company} <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <p className="text-blue-400 font-semibold">{exp.company}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2 text-slate-500 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase">
                      {exp.duration}
                    </span>
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-slate-400 text-xs font-bold uppercase">
                      {exp.employmentType}
                    </span>
                  </div>
                </div>
                <div className="md:w-2/3">
                  <ul className="space-y-3 text-slate-400">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-blue-500 mt-1.5">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-8">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-300"
                      >
                        {tech}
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
