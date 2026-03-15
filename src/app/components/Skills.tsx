"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "JavaScript", level: 85 },
  { name: "React", level: 85 },
  { name: "Next.js", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "MongoDB", level: 70 },
  { name: "SQL", level: 80 },
  { name: ".NET", level: 75 },
];

const coreTech = ["React", "Next.js", "Node.js", "MongoDB"];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#071c2c] py-24"
    >
      {/* Background Emerald Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-widest text-emerald-400 mb-3 uppercase">
            Professional Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My Technical Expertise
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A structured overview of my technical strengths and proficiency
            levels across modern development technologies.
          </p>
        </motion.div>

        {/* 2 Column Layout */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT — Progress Bars */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 space-y-8 shadow-2xl">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-300">
                    {skill.name}
                  </span>
                  <span className="text-emerald-400 font-semibold">
                    {skill.level}%
                  </span>
                </div>

                <div className="h-3 rounded-full bg-white/10 overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_25px_rgba(16,185,129,0.7)]"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — Core Tech Highlights */}
          <div className="grid grid-cols-2 gap-8">
            {coreTech.map((tech) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-3xl p-12 flex items-center justify-center text-lg font-semibold text-white hover:border-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all duration-300"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}