/*
  Footer with contact info, hours, and copyright.
  Dark background with gold accents.
*/
export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-dark-700/30 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gold-400">
            Lue&apos;s Painting & Handyman
          </h3>
          <p className="text-gold-500/30 text-sm leading-relaxed">
            Professional painting, handyman services, and home repairs.
            Quality craftsmanship at affordable prices. Free estimates on
            every project.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-500/40 mb-4">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-gold-300/40">
            <li>(555) 123-4567</li>
            <li>kevin@luespainting.com</li>
            <li>Greater Metro Area</li>
            <li>& Surrounding Communities</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-500/40 mb-4">
            Hours
          </h4>
          <ul className="space-y-2 text-sm text-gold-300/40">
            <li>Mon &ndash; Fri: 7:00 AM &ndash; 6:00 PM</li>
            <li>Sat: 8:00 AM &ndash; 3:00 PM</li>
            <li>Sun: Closed</li>
          </ul>
          <p className="text-xs text-gold-600/30 mt-3">
            * Flexible scheduling available. Contact us for weekend or
            evening appointments.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-dark-700/30 text-center text-gold-600/30 text-xs">
        &copy; {new Date().getFullYear()} Lue&apos;s Painting & Handyman. All
        rights reserved.
      </div>
    </footer>
  );
}
