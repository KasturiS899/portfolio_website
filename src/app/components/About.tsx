"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center 
                 bg-gradient-to-br from-[#0a0f1f] via-[#0c1426] to-[#0a0f1f] 
                 px-4 overflow-hidden"
    >
      {/* CENTER SOFT GLOW */}
      <motion.div
        className="absolute w-[700px] h-[700px] 
             bg-teal-500/20 rounded-full blur-[160px]"
        animate={{
          opacity: [0.15, 0.35, 0.15],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="relative w-full max-w-2xl 
           rounded-3xl border border-white/10 
           bg-gradient-to-br from-white/5 to-white/[0.02] 
           backdrop-blur-2xl 
           px-6 sm:px-10 py-10 text-center
           shadow-[0_0_60px_rgba(0,255,200,0.05)]"
      >
        {/* FLOATING CIRCLE TOP LEFT */}
        <div
          className="absolute -top-12 -left-12 w-40 h-40 
                        border border-teal-400/20 rounded-full"
        />

        {/* FLOATING CIRCLE BOTTOM RIGHT */}
        <div
          className="absolute -bottom-16 -right-16 w-50 h-50
                        border border-teal-400/20 rounded-full"
        />

        {/* GLOWING RING LOGO */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full 
                            bg-teal-400/40 blur-xl"
            />
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-wide">
          About
          <span className="text-4xl sm:text-5xl font-bold text-teal-400 mb-6 tracking-wide">
            {" "}
            Me
          </span>
        </h2>

        {/* TEXT */}
        <p
          className="text-gray-300 text-base sm:text-lg leading-relaxed 
                      max-w-2xl mx-auto mb-6"
        >
          I&apos;m a full-stack developer driven by clean code, intuitive
          design, and real-world results. I build web applications that are
          fast, scalable, and user-focused.
        </p>

        <p
          className="text-gray-400 text-sm sm:text-base 
                      max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          This portfolio reflects my journey — from technical challenges to
          creative solutions — and showcases the skills, experience, and passion
          I bring to every project.
        </p>

        {/* BUTTON */}
        <a
          href="/kasturi_shahapurkar_fullstack_resume.pdf"
          download
          className="inline-block px-8 py-3 rounded-full 
             border border-teal-400 
             text-teal-400 
             hover:bg-teal-400 
             hover:text-black 
             transition-all duration-300
             shadow-[0_0_25px_rgba(45,212,191,0.35)]"
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}
