"use client";

import { useState } from "react";

export function SignupSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Start your journey
        </h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-full px-6 py-4 text-lg focus:outline-none focus:border-white/40 transition"
                required
              />
            </div>

            <div>
              <label className="block text-white/70 mb-3 text-sm">
                How did you hear about us?
              </label>
              <input
                type="text"
                placeholder="Your answer"
                className="w-full bg-white/10 border border-white/20 rounded-full px-6 py-4 text-lg focus:outline-none focus:border-white/40 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-white text-black rounded-full text-lg font-medium hover:bg-white/90 transition"
            >
              Join the waitlist
            </button>
          </form>
        ) : (
          <div className="text-center">
            <div className="inline-block bg-green-500/20 border border-green-500/50 rounded-full px-8 py-4 mb-4">
              <p className="text-lg">You're on the list!</p>
            </div>
            <p className="text-white/70">
              Cosmos is the home you've been searching for.
            </p>
          </div>
        )}

        <p className="text-center text-white/50 mt-8 text-sm">
          <img
            src="https://ext.same-assets.com/3746326191/1157079586.svg"
            alt="Cosmos"
            className="inline-block w-6 h-6 mr-2"
          />
          Cosmos is the home you've been searching for.
        </p>
      </div>
    </section>
  );
}
