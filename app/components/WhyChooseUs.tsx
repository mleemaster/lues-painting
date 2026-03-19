/*
  Why Choose Us section — four value propositions in a grid.
  Dark cards with gold accent circles, inspired by Turf Tech's WhyUs layout.
*/
const reasons = [
  {
    title: "Free Estimates",
    description:
      "No hidden fees, no pressure. We'll assess your project and give you an honest, upfront quote at no cost.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold-500">
        <path d="M9 14l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Affordable Pricing",
    description:
      "Quality work doesn't have to break the bank. We keep our prices reasonable and competitive without cutting corners.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold-500">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 7v10M9 9.5c0-1.38 1.34-2.5 3-2.5s3 1.12 3 2.5-1.34 2.5-3 2.5-3 1.12-3 2.5 1.34 2.5 3 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Quality Craftsmanship",
    description:
      "We take pride in every brushstroke and every repair. Our goal is perfection, and we don't stop until you're satisfied.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold-500">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Reliable & Friendly",
    description:
      "We show up on time, communicate clearly, and treat your home with respect. No surprises, just great service.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold-500">
        <path d="M17 18c0-2.21-2.24-4-5-4s-5 1.79-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 px-6 bg-dark-900/60">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
          Why Choose Us
        </h2>
        <p className="text-gold-500/60 text-center max-w-lg mx-auto mb-16">
          What sets Lue&apos;s Painting & Handyman apart from the rest.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="text-center bg-dark-800/40 border border-dark-700/40 rounded-2xl p-8 hover:border-gold-500/25 transition-all duration-300"
            >
              <div className="mx-auto w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mb-5">
                {reason.icon}
              </div>
              <h3 className="text-lg font-medium text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-sm text-gold-300/40 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
