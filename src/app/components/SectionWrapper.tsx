"use client";
import React from "react";

const SectionWrapper = ({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) => {
  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center justify-center px-4 py-24 overflow-hidden"
    >
      {/* Glow blobs */}
      <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-32 w-[400px] h-[400px] bg-teal-500/30 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative w-full">{children}</div>
    </section>
  );
};

export default SectionWrapper;
