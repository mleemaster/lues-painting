/*
  Full-viewport hero with a painted home exterior.
  Uses Unsplash direct CDN URLs (no API key needed).
  Dark gradient overlay with gold accents, tagline from business description.
*/
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80&fit=crop"
        alt="Beautifully painted home interior"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/85 via-dark-950/60 to-dark-950/95" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-gold-500 text-sm font-medium uppercase tracking-[0.25em] mb-6">
          Painting & Handyman Services
        </p>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4 text-white">
          Lue&apos;s Painting & Handyman
        </h1>
        <p className="text-lg md:text-xl font-light text-gold-300/80 max-w-xl mx-auto mb-4">
          Quality is Not an Option &mdash; It&apos;s Our Goal.
        </p>
        <p className="text-sm text-gold-400/50 max-w-md mx-auto mb-10">
          Affordable &amp; reasonable prices. Free estimates on every project.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-block bg-gold-500 hover:bg-gold-400 text-dark-950 text-sm font-medium px-8 py-3.5 rounded-full transition-colors"
          >
            Get a Free Estimate
          </a>
          <a
            href="#services"
            className="inline-block border border-gold-500/40 hover:border-gold-400/60 text-gold-400 text-sm font-medium px-8 py-3.5 rounded-full transition-colors"
          >
            View Services
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-5 h-8 border-2 border-gold-500/50 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-gold-500/70 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
