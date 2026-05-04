import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2, Star } from "lucide-react";

import rkInteriorImg from "../assets/RKinterior.png";
import portfolioImg from "../assets/Portfolio.png";
import skillxImg from "../assets/Skillx.png";
import xotoImg from "../assets/xotoae.png";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Xoto Real Estate",
      description:
        "Frontend development of a multilingual real estate platform for the UAE market. Focused on responsive UI and API integration. Implemented a language-switching system allowing users to view the website in 12 different languages with automatic content translation.",
      technologies: ["React.js", "Node.js", "Express.js", "Tailwind CSS"],
      image: xotoImg,
      liveLink: "https://xoto.ae",
      githubLink: "https://github.com/ayush-rajpalani/xoto",
      featured: true,
    },
    {
      id: 2,
      title: "RK Interior Studio",
      description:
        "Premium architecture and interior design full-stack website showcasing high-end projects and services. Implemented a visually rich, responsive layout tailored for high-performance portfolio presentation.",
      technologies: ["React.js", "Node.js", "Express.js", "Tailwind CSS"],
      image: rkInteriorImg,
      liveLink: "https://rkinteriorstudio.in",
      githubLink: "https://github.com/ayush-rajpalani/rk-interior",
      featured: false,
    },
    {
      id: 3,
      title: "Portfolio Website",
      description:
        "Personalized professional portfolio to showcase technical skills and web development projects. Optimized web page loading time by 30%.",
      technologies: ["React.js", "Tailwind CSS", "HTML5", "CSS3"],
      image: portfolioImg,
      liveLink: "https://ayush-portfolio-12.vercel.app/",
      githubLink: "https://github.com/ayush-rajpalani/portfolio",
      featured: false,
    },
    {
      id: 4,
      title: "Skill-X Training Academy",
      description:
        "Professional IT training platform focused on developing industry-ready talent. Provided a streamlined UI for program details and hands-on learning.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: skillxImg,
      liveLink: "https://kotiboxskillxacademy.com/",
      githubLink: "https://github.com/ayush-rajpalani/skill-x",
      featured: false,
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full py-24 bg-background text-foreground overflow-hidden theme-transition"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-4 tracking-tighter theme-transition"
          >
            My <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4 md:px-0">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group relative bg-card border border-border rounded-2xl md:rounded-3xl overflow-hidden hover:border-blue-500/50 theme-transition duration-500"
            >
              <div className="aspect-video overflow-hidden bg-background p-3 md:p-4 relative theme-transition">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {project.featured && (
                    <span className="flex items-center gap-1 px-2 md:px-3 py-1 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-wider border border-yellow-500/20 theme-transition">
                      <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                      Featured
                    </span>
                  )}
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-background border border-border text-muted rounded-md text-[8px] md:text-[10px] font-bold uppercase tracking-widest theme-transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-2 md:mb-3 text-foreground group-hover:text-blue-600 theme-transition">{project.title}</h3>
                <p className="text-muted text-xs md:text-sm mb-6 leading-relaxed line-clamp-2 font-medium theme-transition">
                  {project.description}
                </p>
                <div className="flex gap-3 md:gap-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 md:py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20"
                  >
                    <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 md:px-5 py-2.5 md:py-3 bg-card hover:bg-background border border-border rounded-xl font-black text-xs theme-transition"
                  >
                    <Code2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
