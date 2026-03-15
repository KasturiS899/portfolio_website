"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import { FiExternalLink, FiGithub } from "react-icons/fi";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const projects = [
  {
    title: "E-Commerce App",
    description: "Full-stack shopping app with admin dashboard & payments.",
    gradient: "linear-gradient(135deg, #60a5fa, #a78bfa)",
    link: "#",
    github: "#",
  },

  {
    title: "Portfolio Website",
    description:
      "A sleek personal portfolio built using Next.js and TailwindCSS.",
    gradient: "linear-gradient(135deg, #34d399, #22d3ee)",
    link: "https://portfolio-website-red-omega-49.vercel.app/",
    github: "https://github.com/KasturiS899/portfolio_website",
  },
  {
    title: "Blog Platform",
    description:
      "CMS-style blog with rich editor, authentication and comments.",
    gradient: "linear-gradient(135deg, #f472b6, #fb7185)",
    link: "https://blog-app-lqrl.vercel.app/",
    github: "https://github.com/KasturiS899/blog-app",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const inView = useInView(contentRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const titleY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["40px", "0px", "-40px"],
  );
  const sliderY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["60px", "0px", "-60px"],
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* BACKGROUND GLOW */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#020617] to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(52,211,153,0.12),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.12),transparent_40%)]" />
      </motion.div>

      {/* GLOW RODS */}
      <div className="glow-rod left-16 top-1/2 -translate-y-1/2 hidden md:block" />
      <div className="glow-rod right-16 bottom-32 hidden md:block" />

      <div ref={contentRef} className="relative z-10 w-full px-6">
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ y: titleY }}
          className="text-center mb-14"
        >
          <p className="text-sm tracking-widest text-emerald-400 mb-2">
            02 <span className="text-white font-semibold">Projects</span>
          </p>
          <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
            Selected work & case studies
          </p>
        </motion.div>

        {/* SWIPER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ y: sliderY }}
          className="max-w-6xl mx-auto"
        >
          <Swiper
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            coverflowEffect={{
              rotate: 15,
              depth: 180,
              modifier: 1.4,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="pb-16"
          >
            {projects.map((project, i) => (
              <SwiperSlide
                key={i}
                style={{ width: "320px", height: "400px" }}
                className="rounded-2xl"
              >
                <div className="h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-400/40 transition">
                  {/* HEADER */}
                  <div
                    className="h-40 flex items-center justify-center"
                    style={{ background: project.gradient }}
                  >
                    <span className="text-6xl font-bold text-white/20">
                      {project.title[0]}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 flex flex-col h-[calc(100%-160px)]">
                    <h3 className="text-lg font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 flex-1">
                      {project.description}
                    </p>

                    <div className="flex gap-3 mt-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-xs rounded-full border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black transition flex items-center gap-1"
                      >
                        <FiExternalLink /> Live
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-xs rounded-full border border-white/30 text-white hover:border-white transition flex items-center gap-1"
                      >
                        <FiGithub /> GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
