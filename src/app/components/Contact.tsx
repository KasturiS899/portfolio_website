"use client";
import { useState } from "react";
import { FaGithubSquare, FaLinkedin } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";
import FloatingInput from "./FloatingInput";
import { HiOutlineMail } from "react-icons/hi";
export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    const formData = new FormData(e.currentTarget);

    const data = {
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.message || "Something went wrong.");
      } else {
        setSuccess(
          "Thank you for reaching out! Your message has been sent successfully. I will review it and get back to you soon.",
        );

        (e.target as HTMLFormElement).reset();

        // auto hide after 5s
        setTimeout(() => {
          setSuccess("");
        }, 5000);
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <SectionWrapper id="contact">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        <div className="relative z-10">
          {/* heading */}

          <div className="text-white px-6 md:px-16 pt-16 pb-8 pb-16 flex flex-col md:flex-row gap-16">
            {/* LEFT */}
            <div className="md:w-1/2 flex flex-col justify-center space-y-8">
              <div>
                <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">
                  Let’s Work Together
                </p>

                {/* typing heading */}
                <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                  <span className="typing-text">Get In Touch</span>
                </h1>
              </div>

              {/* description */}
              <p className="text-gray-400 max-w-md leading-relaxed">
                I&apos;m always open to discussing new opportunities, creative
                ideas, or collaborations. Whether you have a project in mind or
                just want to say hello — feel free to reach out.
              </p>

              {/* email */}
              <a
                href="mailto:kasturishahapurkar25@gmail.com"
                className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
              >
                <HiOutlineMail className="text-2xl" />
                kasturishahapurkar25@gmail.com
              </a>

              {/* social icons */}
              <div className="flex gap-6 pt-4 text-3xl">
                <a
                  href="https://www.linkedin.com/in/kasturi-shahapurkar-b1612b21a/"
                  target="_blank"
                  className="hover:text-emerald-400 hover:scale-110 transition"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://github.com/KasturiS899"
                  target="_blank"
                  className="hover:text-emerald-400 hover:scale-110 transition"
                >
                  <FaGithubSquare />
                </a>
              </div>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="md:w-1/2 space-y-8">
              {/* Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FloatingInput
                  label="First Name"
                  name="first_name"
                  maxLength={50}
                />

                <FloatingInput
                  label="Last Name"
                  name="last_name"
                  maxLength={50}
                />
              </div>

              {/* Email */}
              <FloatingInput
                label="Email Address"
                name="email"
                type="email"
                maxLength={50}
              />

              {/* Phone with country code */}
              <div className="flex items-center border border-white/30 rounded-xl overflow-hidden bg-white/5 focus-within:border-emerald-400">
                <span className="px-4 text-gray-300 border-r border-white/20">
                  +91
                </span>

                <input
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={10}
                  required
                  placeholder="Phone Number"
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(
                      /\D/g,
                      "",
                    );
                  }}
                  className="w-full px-4 py-4 bg-transparent text-white outline-none"
                />
              </div>

              {/* Subject */}
              <FloatingInput label="Subject" name="subject" maxLength={100} />

              {/* Message */}
              <textarea
                name="message"
                required
                maxLength={500}
                placeholder="Your message..."
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-emerald-400 resize-none"
              />

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-semibold hover:scale-[1.02] transition"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {success && (
                <div className="flex items-start gap-3 p-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 text-sm">
                  <span className="text-lg">✅</span>
                  <p>{success}</p>
                </div>
              )}
              {error && <p className="text-red-400">{error}</p>}
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
