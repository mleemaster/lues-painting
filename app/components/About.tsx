/*
  About section — Kevin Lue's personal story with centered layout on dark background.
*/
export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6 text-white">
          Meet Kevin Lue
        </h2>
        <p className="text-gold-300/50 text-lg leading-relaxed mb-6">
          Hello there! My name is Kevin Lue, and I&apos;m the founder of Lue&apos;s
          Painting & Handyman. I started this business with a simple belief:
          everyone deserves quality work at a fair price. Whether it&apos;s a
          fresh coat of paint to breathe new life into a room or a handyman
          fix that&apos;s been on your to-do list for months, I take pride in
          getting the job done right.
        </p>
        <p className="text-gold-300/50 text-lg leading-relaxed">
          Don&apos;t be shy to reach out with any questions or concerns. I offer
          free estimates on every project and keep my prices affordable and
          reasonable. Quality is not an option &mdash; it&apos;s our goal. I
          hope to hear from you soon, and I look forward to earning your trust.
        </p>
      </div>
    </section>
  );
}
