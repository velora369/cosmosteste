"use client";

import { useEffect, useState } from "react";

const contentTypes = [
  "anything",
  "articles",
  "products",
  "photos",
  "quotes",
  "videos",
  "links",
  "notes",
  "text",
];

export function DiscoverSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % contentTypes.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="text-center max-w-4xl">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-12 leading-tight">
          Discover and collect the best inspiration
        </h2>

        <div className="flex items-center justify-center gap-4 text-2xl md:text-4xl text-white/70">
          <span>One home to save</span>
          <span
            key={currentIndex}
            className="inline-block min-w-[250px] text-left font-bold text-white animate-fade-in"
          >
            {contentTypes[currentIndex]}
          </span>
        </div>
      </div>
    </section>
  );
}
