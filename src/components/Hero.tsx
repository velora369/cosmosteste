"use client";

import { useEffect, useState } from "react";

const rotatingWords = [
  "curators",
  "photographers",
  "creatives",
  "designers",
  "everyone",
  "artists",
];

export function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
      {/* Background floating images */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <img
          src="https://ext.same-assets.com/3746326191/697644982.jpeg"
          alt=""
          className="absolute top-20 left-10 w-32 h-40 object-cover rotate-[-15deg]"
        />
        <img
          src="https://ext.same-assets.com/3746326191/2850011933.jpeg"
          alt=""
          className="absolute top-40 right-20 w-40 h-32 object-cover rotate-[12deg]"
        />
        <img
          src="https://ext.same-assets.com/3746326191/4164845564.jpeg"
          alt=""
          className="absolute bottom-40 left-32 w-36 h-36 object-cover rotate-[-8deg]"
        />
        <img
          src="https://ext.same-assets.com/3746326191/3750488204.jpeg"
          alt=""
          className="absolute bottom-20 right-40 w-44 h-32 object-cover rotate-[18deg]"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        <h1 className="text-[120px] md:text-[180px] lg:text-[240px] font-bold leading-none tracking-tight mb-8">
          COSMOS
          <sup className="text-6xl md:text-8xl">©</sup>
        </h1>

        <div className="flex items-center justify-center gap-4 text-xl md:text-2xl text-white/70">
          <span>A discovery engine for</span>
          <span className="inline-block min-w-[200px] text-left">
            <span
              key={currentWordIndex}
              className="inline-block border border-white/30 rounded-full px-6 py-2 animate-fade-in"
            >
              {rotatingWords[currentWordIndex]}
            </span>
          </span>
        </div>
      </div>

      {/* Cookie consent */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-sm text-white/70 flex items-center gap-4">
        <span>This website uses cookies.</span>
        <button className="text-white hover:underline">Accept</button>
      </div>
    </section>
  );
}
