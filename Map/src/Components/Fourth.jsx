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
            My <span className="text-blue-500">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "112px" }}
            viewport={{ once: true }}
            className="h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all"
            >
              <div className="aspect-video overflow-hidden bg-slate-900 p-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  {project.featured && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      <Star className="w-3 h-3 fill-yellow-500" />
                      Featured
                    </span>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded-md text-[10px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold text-sm transition-all"
                  >
                    <Code2 className="w-4 h-4" />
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
