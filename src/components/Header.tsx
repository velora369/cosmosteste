"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="https://ext.same-assets.com/3746326191/3999213936.svg"
            alt="Cosmos Logo"
            className="h-8 w-8"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/manifesto"
            className="text-sm text-white/70 hover:text-white transition"
          >
            Manifesto
          </Link>
          <Link
            href="/careers"
            className="text-sm text-white/70 hover:text-white transition"
          >
            Careers
          </Link>
          <Link
            href="/discover"
            className="text-sm text-white/70 hover:text-white transition"
          >
            Discover
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm px-4 py-2 rounded-full text-white/70 hover:text-white transition"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="text-sm px-6 py-2 rounded-full bg-white text-black hover:bg-white/90 transition"
          >
            Sign up
          </Link>
        </div>
      </div>

      {/* Theme Toggle - Bottom Left */}
      <div className="fixed bottom-8 left-8 flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full p-1">
        <button
          onClick={() => setTheme("dark")}
          className={`px-4 py-2 rounded-full text-sm transition ${
            theme === "dark" ? "bg-white text-black" : "text-white"
          }`}
        >
          Dark
        </button>
        <button
          onClick={() => setTheme("light")}
          className={`px-4 py-2 rounded-full text-sm transition ${
            theme === "light" ? "bg-white text-black" : "text-white"
          }`}
        >
          Light
        </button>
      </div>

      {/* Scroll Indicator - Bottom Right */}
      <div className="fixed bottom-8 right-8 flex flex-col items-center gap-2 text-white/50">
        <span className="text-sm">Scroll to explore</span>
        <img
          src="https://ext.same-assets.com/3746326191/482857046.svg"
          alt="Scroll down"
          className="w-6 h-6 animate-bounce"
        />
      </div>
    </header>
  );
}
