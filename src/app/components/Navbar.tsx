"use client";

import { useEffect, useState } from "react";

const links = ["home", "about", "skills", "projects", "contact", "reviews"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Detect if left hero section
      setScrolled(scrollY > 80);

      const scrollPos = scrollY + 150;

      for (const id of links) {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;

          if (scrollPos >= top && scrollPos < top + height) {
            setActive(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-black/60 border-b border-white/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-full mx-auto flex items-center justify-between px-8 py-5">
          {/* Logo */}
          <div className="text-2xl font-bold text-white logo-img">
            <span className="text-white relative -top-2">K</span>
            <span className="text-emerald-400 ">S</span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-12 text-gray-300">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  onClick={() => setActive(link)}
                  className={`group relative capitalize transition-colors duration-300 ${
                    active === link
                      ? "text-emerald-400"
                      : "hover:text-emerald-400"
                  }`}
                >
                  {link}

                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-emerald-400
                    transition-all duration-300 ease-in-out
                    ${active === link ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="absolute top-6 right-8 text-3xl text-white"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        <ul className="h-full flex flex-col justify-center items-center gap-8 text-2xl">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={() => {
                  setActive(link);
                  setOpen(false);
                }}
                className={`capitalize transition-colors duration-300 ${
                  active === link
                    ? "text-emerald-400"
                    : "text-white hover:text-emerald-400"
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
