"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { FiChevronsDown } from "react-icons/fi";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--y", `${e.clientY - rect.top}px`);
    };

    el.addEventListener("mousemove", move);
    return () => el.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center pt-32 overflow-hidden text-white bg-[#071c2c] "
    >
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left Glow */}
        {/* <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" /> */}

        {/* Bottom Right Glow */}
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" />
      </div>
      {/* LEFT SIDE IMAGE BLENDED */}
      {/* LEFT SIDE IMAGE BLENDED */}
      <div className="absolute left-0 top-0 h-full w-1/2 hidden md:block overflow-hidden">
        <Image
          src="/images/img1.png"
          alt="Kasturi"
          fill
          priority
          className="object-cover object-left "
        />

        {/* Left fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071c2c] via-transparent to-transparent" />

        {/* Right fade (THIS fixes straight cut) */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#071c2c]  to-transparent" />

        {/* Subtle dark overlay for cinematic tone */}
        <div className="absolute inset-0 " />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:pl-[50%] mt-6 md:mt-0">
        <div className="max-w-2xl">
          <p className="text-gray-400 mb-6 text-lg">Hello, I&apos;m</p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight customefont">
            <span className="text-emerald-400">K</span>
            ASTURI
          </h1>

          <p className="mt-6 text-xl text-gray-400">
            Web Developer with a Versatile{" "}
            <span className="text-emerald-400 font-semibold whitespace-nowrap">
              Tech Stack
            </span>
          </p>
          <p className="text-gray-400 leading-relaxed">
            I specialize in building modern, scalable web applications using
            React, Next.js, TypeScript, and MongoDB. My focus is on clean
            architecture, performance optimization, and intuitive user
            experiences.
          </p>

          <p className="text-gray-500 leading-relaxed">
            Passionate about crafting elegant solutions, I continuously explore
            emerging technologies and best practices to deliver high-quality,
            production-ready applications.
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-5 py-2 md:px-8 md:py-3 rounded-md bg-emerald-500 hover:bg-emerald-600 transition font-medium shadow-lg shadow-emerald-500/30"
            >
              Get In Touch
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-5 py-2 md:px-8 md:py-3 rounded-md border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 transition"
            >
              View Projects
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Icon */}
      <button
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-2xl text-gray-400 animate-bounce hover:text-emerald-400 transition"
      >
        <FiChevronsDown />
      </button>
    </section>
  );
}
