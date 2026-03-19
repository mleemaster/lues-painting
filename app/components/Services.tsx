/*
  Services grid — six core offerings displayed as dark glass cards
  with gold icon accents. Tailored to painting & handyman work.
*/
const services = [
  {
    title: "Interior Painting",
    description:
      "Walls, ceilings, trim, and accent features. We prep thoroughly, use premium paints, and leave clean lines every time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold-400">
        <path d="M4 24h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 24V10h12v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 24v-6h4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 14h2M15 14h2M11 18h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 10l6-6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Exterior Painting",
    description:
      "Siding, trim, shutters, doors, and more. Weather-resistant finishes that protect your home and boost curb appeal for years.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold-400">
        <rect x="3" y="8" width="22" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 14h22M10 8v16M18 8v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 4h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Drywall Repair",
    description:
      "Patch holes, fix cracks, smooth water damage, and restore walls to a flawless finish before the first coat goes on.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold-400">
        <rect x="4" y="4" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 14h20M14 4v20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "General Handyman",
    description:
      "Shelving, door repairs, fixture installation, minor plumbing, and all the odd jobs that keep your home running smoothly.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold-400">
        <path d="M16 4l-2 8 8-2-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 12L6 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M4 22l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Pressure Washing",
    description:
      "Driveways, sidewalks, decks, and siding blasted clean. Removes years of grime and preps surfaces for fresh paint or stain.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold-400">
        <path d="M6 20l4-8h8l4 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 12V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 4h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 24h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 20v4M18 20v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Deck & Fence Staining",
    description:
      "Sand, stain, and seal your deck or fence to restore its natural beauty and protect it from the elements season after season.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold-400">
        <path d="M4 20h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 20V8M12 20V8M18 20V8M24 20V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M4 8h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 8V4M12 8V4M18 8V4M24 8V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
          What We Do
        </h2>
        <p className="text-gold-500/60 text-center max-w-lg mx-auto mb-16">
          From fresh coats of paint to everyday repairs — we handle it all.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-dark-800/50 border border-dark-700/50 rounded-2xl p-8 hover:bg-dark-800/80 hover:border-gold-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-medium text-white mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-gold-300/40 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
