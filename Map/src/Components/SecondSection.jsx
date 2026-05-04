import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Database, Cpu, GraduationCap, Briefcase } from "lucide-react";

const About = () => {
  const skills = [
    {
      name: "JavaScript",
      icon: Code2,
      color: "text-amber-600",
      bg: "bg-amber-50",
      desc: "Logic & Interaction"
    },
    {
      name: "React.js",
      icon: Globe,
      color: "text-blue-600",
      bg: "bg-blue-50",
      desc: "Modern Frontend"
    },
    {
      name: "Node.js",
      icon: Database,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      desc: "Server Architecture"
    },
    {
      name: "MongoDB",
      icon: Cpu,
      color: "text-green-600",
      bg: "bg-green-50",
      desc: "Database Design"
    },
  ];

  return (
    <section id="about" className="relative w-full py-24 md:py-32 bg-background overflow-hidden theme-transition">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-8 md:space-y-12"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-foreground text-center lg:text-left theme-transition">
                Crafting <br className="hidden lg:block" />
                <span className="text-gradient">Digital Stories.</span>
              </h2>
              <div className="w-16 md:w-24 h-1 bg-blue-600 rounded-full mx-auto lg:mx-0"></div>
            </div>

            <div className="space-y-6 text-muted text-base md:text-xl leading-relaxed font-medium text-center lg:text-left px-4 lg:px-0 theme-transition">
              <p>
                I am a dedicated <span className="text-foreground font-black theme-transition">Full-Stack Architect</span> specializing 
                in the MERN ecosystem. My approach combines technical precision with 
                creative problem-solving to deliver products that don't just work, but excel.
              </p>
              <p>
                With a background in Computer Science, I bridge the gap between complex 
                backend requirements and intuitive frontend experiences, ensuring 
                every project is <span className="text-foreground font-black theme-transition">scalable</span> and user-centric.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 px-4 lg:px-0">
              {skills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  className="p-5 md:p-6 bg-card border border-border rounded-2xl md:rounded-3xl group hover:border-blue-600/30 hover:bg-background hover:shadow-xl hover:shadow-blue-900/5 theme-transition cursor-default"
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl ${skill.bg} dark:bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <skill.icon className={`w-5 h-5 md:w-6 md:h-6 ${skill.color}`} />
                  </div>
                  <h4 className="text-base md:text-lg font-black mb-1 theme-transition">{skill.name}</h4>
                  <p className="text-[10px] md:text-sm text-muted font-bold uppercase tracking-wider theme-transition">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Experience/Education Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
              <div className="relative p-10 bg-card border border-border rounded-[2rem] space-y-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Current Focus</h3>
                    <p className="text-muted font-bold uppercase tracking-widest text-xs mt-1">Professional Journey</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-6 bg-background rounded-2xl border border-border hover:border-blue-600/30 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-black text-blue-600 dark:text-blue-400">Kotibox Global</h4>
                      <span className="text-[10px] px-2 py-1 bg-green-500/10 text-green-600 rounded-full font-black uppercase tracking-widest border border-green-500/20">Active</span>
                    </div>
                    <p className="text-foreground font-bold">MERN Stack Developer</p>
                    <p className="text-muted text-sm mt-1 font-medium">Building high-traffic web solutions and premium interfaces.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 bg-card border border-border rounded-[2rem] space-y-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-background border border-border rounded-2xl">
                  <GraduationCap className="w-6 h-6 text-muted" />
                </div>
                <div>
                  <h3 className="text-2xl font-black">Academic Base</h3>
                  <p className="text-muted font-bold uppercase tracking-widest text-xs mt-1">Foundation</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-muted text-lg leading-relaxed font-medium">
                  B.Tech in <span className="text-foreground font-bold">Computer Science</span> from 
                  Poornima Institute of Engineering & Technology. Focused on 
                  Algorithms, Database Systems, and Web Engineering.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
