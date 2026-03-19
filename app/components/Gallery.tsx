/*
  Portfolio gallery — masonry grid of painting/handyman projects with a
  fullscreen overlay gallery. Dark theme with gold accents.
*/
"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";

const projects = [
  {
    id: 1,
    title: "Modern Living Room",
    src: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
    width: 800,
    height: 1000,
  },
  {
    id: 2,
    title: "Exterior House Repaint",
    src: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 3,
    title: "Accent Wall Feature",
    src: "https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800&h=900&dpr=2",
    width: 800,
    height: 900,
  },
  {
    id: 4,
    title: "Kitchen Cabinet Refinish",
    src: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 5,
    title: "Bathroom Renovation",
    src: "https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
    width: 800,
    height: 1000,
  },
  {
    id: 6,
    title: "Deck Staining Project",
    src: "https://images.pexels.com/photos/5997993/pexels-photo-5997993.jpeg?auto=compress&cs=tinysrgb&w=800&h=900&dpr=2",
    width: 800,
    height: 900,
  },
  {
    id: 7,
    title: "Bedroom Makeover",
    src: "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=2",
    width: 800,
    height: 800,
  },
  {
    id: 8,
    title: "Commercial Office Painting",
    src: "https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 9,
    title: "Front Porch Restoration",
    src: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
    width: 800,
    height: 1000,
  },
  {
    id: 10,
    title: "Hallway & Trim Work",
    src: "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
];

const expandedProjects = [
  ...projects,
  {
    id: 11,
    title: "Nursery Color Design",
    src: "https://images.pexels.com/photos/3932930/pexels-photo-3932930.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 12,
    title: "Fence Staining",
    src: "https://images.pexels.com/photos/5997964/pexels-photo-5997964.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
    width: 800,
    height: 1000,
  },
  {
    id: 13,
    title: "Garage Door Repaint",
    src: "https://images.pexels.com/photos/209315/pexels-photo-209315.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 14,
    title: "Dining Room Transformation",
    src: "https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800&h=900&dpr=2",
    width: 800,
    height: 900,
  },
  {
    id: 15,
    title: "Drywall Patch & Paint",
    src: "https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=2",
    width: 800,
    height: 800,
  },
  {
    id: 16,
    title: "Staircase Refinish",
    src: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 17,
    title: "Entryway Accent",
    src: "https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
    width: 800,
    height: 1000,
  },
  {
    id: 18,
    title: "Sunroom Painting",
    src: "https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
  {
    id: 19,
    title: "Basement Finish",
    src: "https://images.pexels.com/photos/3935333/pexels-photo-3935333.jpeg?auto=compress&cs=tinysrgb&w=800&h=900&dpr=2",
    width: 800,
    height: 900,
  },
  {
    id: 20,
    title: "Crown Molding Install",
    src: "https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
    width: 800,
    height: 600,
  },
];

function GalleryCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <div className="break-inside-avoid group relative overflow-hidden rounded-xl">
      <Image
        src={project.src}
        alt={project.title}
        width={project.width}
        height={project.height}
        className="w-full transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-colors duration-300 flex items-end">
        <p className="text-white text-sm font-medium px-4 pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.title}
        </p>
      </div>
    </div>
  );
}

function GalleryImage({
  project,
  aspect,
  sizes,
}: {
  project: (typeof expandedProjects)[number];
  aspect: string;
  sizes: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-xl ${aspect}`}>
      <Image
        src={project.src}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <p className="absolute bottom-4 left-5 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {project.title}
      </p>
    </div>
  );
}

function FullscreenGallery({
  onClose,
  closing,
}: {
  onClose: () => void;
  closing: boolean;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-dark-950 ${
        closing ? "gallery-overlay-exit" : "gallery-overlay-enter"
      }`}
    >
      <div
        className={`sticky top-0 z-10 bg-dark-950/90 backdrop-blur-md border-b border-gold-500/20 ${
          closing ? "" : "gallery-content-enter"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex items-center justify-between h-16">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-gold-400">Our Portfolio</h2>
            <p className="text-xs text-gold-500/50">
              {expandedProjects.length} Projects
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-dark-700/50 hover:bg-dark-600/50 flex items-center justify-center transition-colors"
            aria-label="Close gallery"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-gold-400">
              <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`overflow-y-auto h-[calc(100vh-64px)] no-scrollbar ${
          closing ? "" : "gallery-content-enter"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gallery-img-reveal">
            {expandedProjects.slice(0, 2).map((p) => (
              <GalleryImage key={p.id} project={p} aspect="aspect-[4/3]" sizes="(max-width: 768px) 100vw, 50vw" />
            ))}
          </div>

          <div className="gallery-img-reveal">
            <GalleryImage project={expandedProjects[2]} aspect="aspect-[21/9]" sizes="100vw" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 gallery-img-reveal">
            {expandedProjects.slice(3, 6).map((p) => (
              <GalleryImage key={p.id} project={p} aspect="aspect-square" sizes="(max-width: 640px) 100vw, 33vw" />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gallery-img-reveal">
            <GalleryImage project={expandedProjects[6]} aspect="aspect-[3/4]" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="grid grid-rows-2 gap-4">
              {expandedProjects.slice(7, 9).map((p) => (
                <GalleryImage key={p.id} project={p} aspect="" sizes="(max-width: 768px) 100vw, 50vw" />
              ))}
            </div>
          </div>

          <div className="gallery-img-reveal">
            <GalleryImage project={expandedProjects[9]} aspect="aspect-[21/9]" sizes="100vw" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 gallery-img-reveal">
            {expandedProjects.slice(10, 14).map((p) => (
              <GalleryImage key={p.id} project={p} aspect="aspect-[3/4]" sizes="(max-width: 768px) 50vw, 25vw" />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gallery-img-reveal">
            <div className="grid grid-rows-2 gap-4">
              {expandedProjects.slice(14, 16).map((p) => (
                <GalleryImage key={p.id} project={p} aspect="" sizes="(max-width: 768px) 100vw, 50vw" />
              ))}
            </div>
            <GalleryImage project={expandedProjects[16]} aspect="aspect-[3/4]" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 gallery-img-reveal">
            {expandedProjects.slice(17, 20).map((p) => (
              <GalleryImage key={p.id} project={p} aspect="aspect-square" sizes="(max-width: 640px) 100vw, 33vw" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [closing, setClosing] = useState(false);
  const closingTimer = useRef<ReturnType<typeof setTimeout>>(null);

  const handleClose = useCallback(() => {
    setClosing(true);
    closingTimer.current = setTimeout(() => {
      setExpanded(false);
      setClosing(false);
    }, 350);
  }, []);

  useEffect(() => {
    return () => {
      if (closingTimer.current) clearTimeout(closingTimer.current);
    };
  }, []);

  return (
    <>
      <section id="portfolio" className="py-24 md:py-32 px-4 md:px-6">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
            Our Portfolio
          </h2>
          <p className="text-gold-500/60 text-center max-w-lg mx-auto mb-16">
            A selection of painting and handyman projects we&apos;ve completed.
          </p>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {projects.map((project) => (
              <GalleryCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-20">
            <button
              onClick={() => setExpanded(true)}
              className="group relative w-full overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className="grid grid-cols-4 h-48 md:h-64">
                {expandedProjects.slice(10, 14).map((p) => (
                  <div key={p.id} className="relative overflow-hidden">
                    <Image
                      src={p.src}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="25vw"
                    />
                  </div>
                ))}
              </div>

              <div className="absolute inset-0 bg-dark-950/60 group-hover:bg-dark-950/50 transition-colors duration-500" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="text-gold-500/60 text-xs font-medium uppercase tracking-[0.2em]">
                  {expandedProjects.length} Projects
                </span>
                <span className="text-white text-2xl md:text-3xl font-light tracking-tight">
                  View the Full Portfolio
                </span>
                <div className="mt-2 flex items-center gap-2 text-gold-400/80 group-hover:text-gold-400 transition-colors">
                  <span className="text-sm font-medium">Explore</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M3 9H15M15 9L10 4M15 9L10 14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {expanded && (
        <FullscreenGallery onClose={handleClose} closing={closing} />
      )}
    </>
  );
}
