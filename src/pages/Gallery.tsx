import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const galleryItems = [
  {
    title: "Pigeon Island Entry",
    type: "image" as const,
    src: "https://images.unsplash.com/photo-1682686580391-615b1f28e479?auto=format&fit=crop&q=80&w=1800",
    fallbackSrc: "https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?auto=format&fit=crop&q=80&w=1400",
    alt: "Scuba diver exploring a reef with rays of sunlight",
  },
  {
    title: "Bluewater Briefing",
    type: "video" as const,
    src: "https://assets.mixkit.co/videos/preview/mixkit-scuba-diver-underwater-seen-from-below-4436-large.mp4",
    fallbackSrc: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&q=80&w=1400",
    poster: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&q=80&w=1400",
    alt: "Divers preparing for a calm blue-water descent",
  },
  {
    title: "Nilaveli Snorkel Run",
    type: "image" as const,
    src: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&q=80&w=1800",
    fallbackSrc: "https://images.unsplash.com/photo-1470214304380-aadaedcfff30?auto=format&fit=crop&q=80&w=1400",
    alt: "Snorkelers in turquoise ocean water",
  },
  {
    title: "Freedive Line Session",
    type: "video" as const,
    src: "https://assets.mixkit.co/videos/preview/mixkit-underwater-diver-free-falling-in-the-sea-42995-large.mp4",
    fallbackSrc: "https://images.unsplash.com/photo-1544551763-ced7a5f51b37?auto=format&fit=crop&q=80&w=1400",
    poster: "https://images.unsplash.com/photo-1544551763-ced7a5f51b37?auto=format&fit=crop&q=80&w=1400",
    alt: "Freediver training in open water",
  },
  {
    title: "Coral Garden Drift",
    type: "image" as const,
    src: "https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?auto=format&fit=crop&q=80&w=1800",
    fallbackSrc: "https://images.unsplash.com/photo-1470214304380-aadaedcfff30?auto=format&fit=crop&q=80&w=1400",
    alt: "Diver exploring coral reef",
  },
  {
    title: "Whale Coast Outlook",
    type: "video" as const,
    src: "https://assets.mixkit.co/videos/preview/mixkit-whale-swimming-in-the-blue-ocean-31882-large.mp4",
    fallbackSrc: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&q=80&w=1400",
    poster: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&q=80&w=1400",
    alt: "Blue-water whale watching outlook",
  },
];

const Gallery = () => {
  const [index, setIndex] = useState(0);
  const [failedMedia, setFailedMedia] = useState<Record<number, boolean>>({});
  const [activeVideo, setActiveVideo] = useState(false);

  const total = galleryItems.length;
  const currentItem = galleryItems[index];

  useEffect(() => {
    setActiveVideo(false);
  }, [index]);

  const itemStates = useMemo(() => {
    return galleryItems.map((_, i) => {
      const rawOffset = (i - index + total) % total;

      if (rawOffset === 0) {
        return {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          blur: "none",
          zIndex: 4,
        };
      }

      if (rawOffset === 1) {
        return {
          x: 240,
          y: 10,
          scale: 0.9,
          opacity: 0.42,
          blur: "blur(1.5px)",
          zIndex: 3,
        };
      }

      if (rawOffset === total - 1) {
        return {
          x: -240,
          y: 10,
          scale: 0.9,
          opacity: 0.42,
          blur: "blur(1.5px)",
          zIndex: 3,
        };
      }

      return {
        x: 0,
        y: 30,
        scale: 0.86,
        opacity: 0,
        blur: "blur(4px)",
        zIndex: 1,
      };
    });
  }, [index, total]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  const getEyebrow = (type: "image" | "video") => {
    return type === "video" ? "Motion Archive" : "Still Archive";
  };

  const getDescription = (type: "image" | "video") => {
    return type === "video"
      ? "Live Trincomalee ocean motion, departures, drift lines, and reef energy captured in real time."
      : "A still frame from the Trincomalee coast, reef edge, and blue-water dive atmosphere.";
  };

  return (
    <SiteLayout>
      <main className="relative min-h-screen overflow-hidden px-4 pb-8 pt-24 md:px-8 md:pb-10 md:pt-28">
        <section className="mx-auto flex w-full max-w-6xl flex-col justify-center py-2 md:py-4">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-accent">
                Gallery
              </p>
              <h1 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
                Trincomalee In Motion
              </h1>
            </div>

            <p className="max-w-xl text-[11px] leading-relaxed tracking-[0.18em] text-white/66">
              Reef lines, snorkel drifts, blue-water departures, and coastal
              moments arranged in a cleaner cinematic media rail.
            </p>
          </div>

          <div className="relative flex flex-1 flex-col items-center justify-center">
            <button
              onClick={handlePrev}
              className="absolute left-0 top-[42%] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white transition hover:bg-white hover:text-black md:left-2"
              aria-label="Previous gallery item"
              type="button"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-0 top-[42%] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white transition hover:bg-white hover:text-black md:right-2"
              aria-label="Next gallery item"
              type="button"
            >
              <ChevronRight size={20} />
            </button>

            <div className="relative flex h-[320px] w-full items-center justify-center md:h-[420px]">
              {galleryItems.map((item, i) => {
                const state = itemStates[i];
                const failed = !!failedMedia[i];
                const isActive = i === index;

                return (
                  <motion.article
                    key={`${item.title}-${i}`}
                    className="absolute overflow-hidden rounded-[1.5rem] border border-white/15 bg-slate-900/20 shadow-[0_24px_55px_rgba(2,12,22,0.4)] backdrop-blur-[2px]"
                    animate={{
                      x: state.x,
                      y: state.y,
                      scale: state.scale,
                      opacity: state.opacity,
                    }}
                    transition={{ duration: 0.65, ease }}
                    style={{
                      zIndex: state.zIndex,
                      filter: state.blur,
                      width: "min(76vw, 760px)",
                      height: "min(48vw, 430px)",
                      maxWidth: "760px",
                      maxHeight: "430px",
                    }}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      {item.type === "video" && !failed ? (
                        <video
                          key={`${item.title}-${isActive}-${activeVideo}`}
                          src={item.src}
                          poster={item.poster || item.fallbackSrc}
                          muted
                          loop
                          playsInline
                          autoPlay={isActive && activeVideo}
                          preload={isActive ? "metadata" : "none"}
                          className="h-full w-full object-cover"
                          onError={() =>
                            setFailedMedia((prev) => ({ ...prev, [i]: true }))
                          }
                        />
                      ) : (
                        <img
                          src={failed ? item.fallbackSrc : item.src}
                          alt={item.alt}
                          className="h-full w-full object-cover"
                          loading={isActive ? "eager" : "lazy"}
                          decoding="async"
                          onError={() =>
                            setFailedMedia((prev) => ({ ...prev, [i]: true }))
                          }
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/6 via-slate-950/8 to-slate-950/40" />

                      {isActive && item.type === "video" && (
                        <button
                          type="button"
                          onClick={() => setActiveVideo((prev) => !prev)}
                          className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/50 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-white/90 backdrop-blur-xl transition hover:bg-slate-900/70"
                        >
                          <Play className="h-3.5 w-3.5" />
                          {activeVideo ? "Pause Preview" : "Play Preview"}
                        </button>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-10 w-full max-w-3xl text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.55, ease }}
                >
                  <p className="text-[10px] uppercase tracking-[0.32em] text-accent">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-white/72">
                    {getEyebrow(currentItem.type)}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl tracking-[0.1em] text-white md:text-4xl">
                    {currentItem.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed tracking-[0.08em] text-white/70 md:text-[15px]">
                    {getDescription(currentItem.type)}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/58">
                    <span className="rounded-full border border-white/10 px-3 py-1.5">
                      Trincomalee
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1.5">
                      {currentItem.type === "video" ? "Motion Clip" : "Still Frame"}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1.5">
                      Ocean Archive
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
};

export default Gallery;
