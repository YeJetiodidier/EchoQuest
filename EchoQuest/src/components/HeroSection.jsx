import React from "react";
import heroImage from "../hero.jpeg";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#040d0a] text-[#e6f4ee]">
      {/* Background hero image */}
      <img
        src={heroImage}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black opacity-40" />
      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300">
          EcoQuest<br />
          <span className="block">One Quest at a Time</span>
        </h1>
        <p className="text-base md:text-lg text-[#addac4] mb-8">
          Join the mission to protect our planet. Explore, learn, and act – all from this single, stunning hero experience.
        </p>
        <a
          href="#"
          className="inline-block bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-bold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-shadow"
        >
          Get Started
        </a>
      </div>
    </section>
  );
}
