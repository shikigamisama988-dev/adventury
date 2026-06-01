"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Lenis from "@studio-freight/lenis";

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: "power3.out",
      });
    };
    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("Sending directly to Adventury...");

    const form = e.currentTarget;
    const data = new FormData(form);
    
    // Simplifies data extraction to ensure seamless payload transmission
    const formData = {
      brand: data.get("brand"),
      email: data.get("email"),
      vision: data.get("vision"),
    };

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus("Success! Your vision has been received.");
        form.reset();
      } else {
        setFormStatus("Error sending submission. Please check connection.");
      }
    } catch (error) {
      setFormStatus("Something went wrong. Please try again.");
    }
  };

  const videos = [
    { src: "/video1.mp4", title: "AI Manifesto Film" },
    { src: "/video2.mp4", title: "Nike AI Commercial" },
    { src: "/video3.mp4", title: "Unexpected AI Concept" },
    { src: "/video4.mp4", title: "Ferrari Spec Ad" },
    { src: "/video5.mp4", title: "Holiday Campaign Film" },
    { src: "/video6.mp4", title: "TOM FORD Spec Ad" },
  ];

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden font-sans selection:bg-purple-500 selection:text-white">
      
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 mix-blend-difference z-50 hidden md:block"
      />

      <header className="fixed top-0 left-0 w-full z-40 p-6 flex justify-between items-center backdrop-blur-sm bg-black/10">
        <div className="text-2xl font-black tracking-wider bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
          ADVENTURY<span className="text-purple-500">.</span>
        </div>
        <a
          href="#contact"
          className="px-5 py-2 border border-neutral-800 rounded-full text-sm font-medium tracking-wide hover:bg-white hover:text-black transition-all duration-300"
        >
          Get AI Content
        </a>
      </header>

      <section className="flex h-screen flex-col items-center justify-center px-4 text-center relative">
        <div className="absolute inset-0 w-full h-full overflow-hidden opacity-20 pointer-events-none z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="/video1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
        </div>

        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-10" />

        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none relative z-20">
          Immense Creativity. <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-amber-400 bg-clip-text text-transparent">
            Commercial Impact.
          </span>
        </h1>

        <p className="mt-8 text-neutral-400 text-base md:text-xl max-w-2xl font-light tracking-wide leading-relaxed relative z-20">
          Adventury crafts hyper-responsive AI advertisement content engineered to capture attention, break algorithms, and scale products beautifully.
        </p>

        <div className="mt-10 animate-bounce text-neutral-600 text-sm tracking-widest uppercase relative z-20">
          Scroll to explore ↓
        </div>
      </section>

      <section className="py-24 bg-neutral-950 border-y border-neutral-900 overflow-hidden relative">
        <div className="absolute top-4 left-8 text-xs font-bold uppercase tracking-widest text-neutral-500 z-10">
          Selected Commercial Works
        </div>

        <div className="flex w-[200%] gap-6 animate-marquee whitespace-nowrap mt-6">
          {[...videos, ...videos].map((video, index) => (
            <div
              key={index}
              className="w-[450px] h-[280px] bg-neutral-900 rounded-2xl overflow-hidden flex-shrink-0 relative group border border-neutral-800 hover:border-purple-500/50 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-300 z-10" />
              
              <div className="absolute inset-0 flex flex-col justify-between p-6 z-20">
                <span className="text-xs font-mono text-purple-400 bg-purple-950/50 px-2 py-1 rounded-md self-start border border-purple-900/40">
                  AI Engine V2
                </span>
                <span className="text-lg font-bold tracking-wide text-white drop-shadow-md">
                  {video.title}
                </span>
              </div>

              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300 z-0"
              >
                <source src={video.src} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center px-4 bg-black relative">
        <div className="w-full max-w-xl p-10 md:p-14 rounded-3xl bg-neutral-900/30 border border-neutral-900 backdrop-blur-2xl shadow-2xl relative z-10">
          <h2 className="text-4xl font-black mb-2 text-white">Let's Build Content.</h2>
          <p className="text-neutral-400 mb-8 text-sm">
            Tell Adventury about your commercial product. We will handle the AI content strategy on tap.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-bold uppercase text-neutral-500 block mb-2">Brand Name</label>
              <input
                type="text"
                name="brand"
                required
                placeholder="e.g., Apple, Nike, Startup"
                className="w-full p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-white outline-none focus:border-purple-500 transition text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-neutral-500 block mb-2">Your Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="hello@yourbrand.com"
                className="w-full p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-white outline-none focus:border-purple-500 transition text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-neutral-500 block mb-2">Campaign Vision</label>
              <textarea
                name="vision"
                required
                placeholder="Describe the commercial impact or aesthetic style you want..."
                rows={4}
                className="w-full p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-white outline-none focus:border-purple-500 transition text-sm resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-bold tracking-wider text-sm hover:opacity-90 transition-all transform active:scale-[0.98]"
            >
              LAUNCH CAMPAIGN WITH ADVENTURY
            </button>

            {formStatus && (
              <p className="text-center text-sm font-medium tracking-wide mt-4 text-purple-400 animate-pulse">
                {formStatus}
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-neutral-600 tracking-widest border-t border-neutral-950">
        © 2026 ADVENTURY CREATIVE LABS. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}