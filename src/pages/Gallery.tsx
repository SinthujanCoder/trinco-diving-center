import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { ACTIVITY_IMAGE_URLS, HOME_IMAGE_URLS } from "@/content/siteContent";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const galleryItems = [
  {
    title: "Pigeon Island Entry",
    type: "image" as const,
    src: ACTIVITY_IMAGE_URLS[0],
    fallbackSrc: HOME_IMAGE_URLS[0],
    alt: "Scuba diver exploring a reef with rays of sunlight",
  },
  {
    title: "Bluewater Briefing",
    type: "image" as const,
    src: ACTIVITY_IMAGE_URLS[1],
    fallbackSrc: HOME_IMAGE_URLS[1],
    alt: "Divers preparing for a calm blue-water descent",
  },
  {
    title: "Nilaveli Snorkel Run",
    type: "image" as const,
    src: HOME_IMAGE_URLS[2],
    fallbackSrc: HOME_IMAGE_URLS[3],
    alt: "Snorkelers in turquoise ocean water",
  },
  {
    title: "Freedive Line Session",
    type: "image" as const,
    src: ACTIVITY_IMAGE_URLS[2],
    fallbackSrc: HOME_IMAGE_URLS[4],
    alt: "Freediver training in open water",
  },
  {
    title: "Coral Garden Drift",
    type: "image" as const,
    src: ACTIVITY_IMAGE_URLS[3],
    fallbackSrc: HOME_IMAGE_URLS[5],
    alt: "Diver exploring coral reef",
  },
  {
    title: "Whale Coast Outlook",
    type: "image" as const,
    src: HOME_IMAGE_URLS[0],
    fallbackSrc: HOME_IMAGE_URLS[1],
    alt: "Blue-water whale watching outlook",
  },
];

const Gallery = () => {
  const [index, setIndex] = useState(0);
  const [failedMedia, setFailedMedia] = useState<Record<number, boolean>>({});

  const total = galleryItems.length;
  const currentItem = galleryItems[index];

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
      <main className="relative h-[100svh] overflow-hidden px-4 pb-4 pt-24 md:px-8 md:pb-8 md:pt-28">
        <section className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center py-1">
          <div className="mb-4 flex flex-col gap-3 md:mb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-accent">
                Gallery
              </p>
              <h1 className="mt-2 font-serif text-3xl tracking-[0.08em] text-white md:text-5xl">
                Underwater Frames
              </h1>
            </div>

            <p className="max-w-lg text-[10px] leading-relaxed tracking-[0.18em] text-white/66 md:text-[11px]">
              A clean, responsive view of reef dives, blue-water clips, and Sri Lankan underwater moments.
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

            <div className="relative flex h-[34svh] min-h-[220px] w-full items-center justify-center md:h-[44svh]">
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

                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/6 via-slate-950/8 to-slate-950/40" />
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-5 w-full max-w-3xl text-center md:mt-8">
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

                  <h3 className="mt-2 font-serif text-xl tracking-[0.1em] text-white md:text-3xl">
                    {currentItem.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-2xl text-[11px] leading-relaxed tracking-[0.08em] text-white/70 md:text-sm">
                    {getDescription(currentItem.type)}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[9px] uppercase tracking-[0.18em] text-white/58 md:text-[10px]">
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
