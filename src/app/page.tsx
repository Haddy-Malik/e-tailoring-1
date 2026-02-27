"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Premium Tailoring Studio"
            fill
            className="object-cover brightness-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Crafting Excellence</span>
            <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-8 serif italic">
              Digital <br />
              <span className="text-primary">Bespoke</span>
            </h1>
            <p className="text-xl text-text-muted mb-10 leading-relaxed font-light">
              Experience the pinnacle of bespoke tailoring. Our master tailors combine centuries-old traditions with modern aesthetics to create garments as unique as you.
            </p>
            <div className="flex gap-6">
              <button className="bg-primary text-background px-10 py-4 font-bold tracking-widest uppercase hover:bg-primary-hover transition-colors">
                Start Fitting
              </button>
              <button className="border border-white/20 px-10 py-4 font-bold tracking-widest uppercase hover:bg-white/10 transition-colors backdrop-blur-sm">
                View Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-secondary/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 border-l-2 border-t-2 border-primary/30 z-0" />
              <div className="relative z-10 border border-glass-border p-3 glass">
                <Image
                  src="/images/craftsmanship.png"
                  alt="Craftsmanship"
                  width={600}
                  height={800}
                  className="w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r-2 border-b-2 border-primary/30 z-0" />
            </div>

            <div>
              <h2 className="text-5xl font-bold mb-8 serif italic">Digital Precision, <br />Human Soul</h2>
              <p className="text-lg text-text-muted mb-8 leading-relaxed">
                Our E-Tailoring platform uses advanced measurement techniques to ensure a perfect fit every time. But beyond the numbers, every stitch is guided by the expertise of our master artisans.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center border border-primary/30 text-primary text-xl font-serif italic">01</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Bespoke Guidance</h4>
                    <p className="text-sm text-text-muted">Direct communication with your personal tailor throughout the process.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center border border-primary/30 text-primary text-xl font-serif italic">02</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Infinite Customization</h4>
                    <p className="text-sm text-text-muted">Choose from thousands of fabrics, liners, buttons, and stitch patterns.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center border border-primary/30 text-primary text-xl font-serif italic">03</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Lifetime Adjustments</h4>
                    <p className="text-sm text-text-muted">We stand by our work. Minor adjustments are free for the life of the garment.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-glass-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl font-serif italic text-primary mb-2">15k+</div>
              <div className="text-xs uppercase tracking-widest text-text-muted">Suits Created</div>
            </div>
            <div>
              <div className="text-5xl font-serif italic text-primary mb-2">100%</div>
              <div className="text-xs uppercase tracking-widest text-text-muted">Perfect Fit Guarantee</div>
            </div>
            <div>
              <div className="text-5xl font-serif italic text-primary mb-2">48h</div>
              <div className="text-xs uppercase tracking-widest text-text-muted">Express Delivery</div>
            </div>
            <div>
              <div className="text-5xl font-serif italic text-primary mb-2">24/7</div>
              <div className="text-xs uppercase tracking-widest text-text-muted">Styling Support</div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .relative { position: relative; }
        .absolute { position: absolute; }
        .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
        .z-0 { z-index: 0; }
        .z-10 { z-index: 10; }
        .h-screen { height: 100vh; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .overflow-hidden { overflow: hidden; }
        .object-cover { object-fit: cover; }
        .brightness-50 { filter: brightness(0.5); }
        .bg-gradient-to-r { background: linear-gradient(to right, var(--background), rgba(13, 13, 15, 0.4), transparent); }
        .max-w-2xl { max-width: 42rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .mb-24 { margin-bottom: 6rem; }
        .text-sm { font-size: 0.875rem; }
        .text-xs { font-size: 0.75rem; }
        .text-lg { font-size: 1.125rem; }
        .text-xl { font-size: 1.25rem; }
        .text-5xl { font-size: 3rem; }
        .text-6xl { font-size: 3.75rem; }
        .md\:text-8xl { font-size: 6rem; }
        .font-bold { font-weight: 700; }
        .font-light { font-weight: 300; }
        .leading-tight { line-height: 1.25; }
        .leading-relaxed { line-height: 1.625; }
        .tracking-widest { letter-spacing: 0.1em; }
        .italic { font-style: italic; }
        .gap-6 { gap: 1.5rem; }
        .gap-20 { gap: 5rem; }
        .gap-12 { gap: 3rem; }
        .py-32 { padding-top: 8rem; padding-bottom: 8rem; }
        .py-24 { padding-top: 6rem; padding-bottom: 6rem; }
        .px-10 { padding-left: 2.5rem; padding-right: 2.5rem; }
        .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
        .w-full { width: 100%; }
        .w-12 { width: 3rem; }
        .h-12 { height: 3rem; }
        .w-40 { width: 10rem; }
        .h-40 { height: 10rem; }
        .p-3 { padding: 0.75rem; }
        .border-y { border-top-width: 1px; border-bottom-width: 1px; }
        .border-glass-border { border-color: var(--glass-border); }
        .text-center { text-align: center; }
        .flex-shrink-0 { flex-shrink: 0; }
        .space-y-8 > * + * { margin-top: 2rem; }
        @media (min-width: 768px) {
          .md\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
          .md\:grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </div>
  );
}
