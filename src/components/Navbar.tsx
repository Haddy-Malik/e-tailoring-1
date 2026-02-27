"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass py-4 shadow-xl" : "bg-transparent py-6"}`}>
      <div className="container flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter serif flex items-center gap-2">
          <span className="text-primary">E</span>-TAILORING
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/tailors" className="hover:text-primary transition-colors">Our Tailors</Link>
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="/measurements" className="hover:text-primary transition-colors">Measurements</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-medium hover:text-primary transition-colors">LOGIN</button>
          <button className="bg-primary text-background px-6 py-2.5 text-sm font-bold tracking-widest uppercase hover:bg-primary-hover transition-colors rounded-none">
            Book a Session
          </button>
        </div>
      </div>

      <style jsx>{`
        nav {
          display: flex;
          align-items: center;
        }
        .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }
        .gap-8 { gap: 2rem; }
        .gap-4 { gap: 1rem; }
        .gap-2 { gap: 0.5rem; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        @media (max-width: 768px) {
          .hidden { display: none; }
        }
      `}</style>
    </nav>
  );
}
