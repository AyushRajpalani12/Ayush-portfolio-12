import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Database, Cpu } from "lucide-react";

const About = () => {
  const skills = [
    {
      name: "JavaScript",
      icon: Code2,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
    {
      name: "React.js",
      icon: Globe,
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      name: "Node.js",
      icon: Database,
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
    {
      name: "MongoDB",
      icon: Cpu,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 bg-slate-950 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-6">
                About <span className="text-blue-500">Me</span>
              </h2>
              <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8"></div>
            </div>

            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                I'm a passionate{" "}
                <span className="text-white font-bold">Full-Stack Developer</span>{" "}
                with a focus on the MERN stack. I love building things that live
                on the internet, whether that be websites, applications, or
                anything in between.
              </p>
              <p>
                My goal is to always build products that provide{" "}
                <span className="text-white font-bold">pixel-perfect</span> user
                experiences with a performant and scalable backend.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-colors"
                >
                  <div className={`p-2 rounded-lg ${skill.bg}`}>
                    <skill.icon className={`w-5 h-5 ${skill.color}`} />
                  </div>
                  <span className="font-bold text-sm">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Cards/Experience */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid gap-6">
              <div className="p-8 bg-blue-600 rounded-3xl shadow-xl shadow-blue-500/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold mb-2">Education</h3>
                <p className="text-blue-100 font-medium">
                  B.Tech in Computer Science
                </p>
                <p className="text-blue-200/70 text-sm">
                  Poornima Institute of Engineering & Technology
                </p>
              </div>
              <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold mb-2">Experience</h3>
                <p className="text-white font-medium">Kotibox Global Technologies</p>
                <p className="text-slate-400 text-sm">Full-Stack Developer Intern</p>
                <div className="mt-4 flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest">
                  <span>Present</span>
                  <div className="w-1 h-1 bg-blue-400 rounded-full animate-ping"></div>
                </div>
              </div>
            </div>

            {/* Background Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/10 blur-[100px] rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
