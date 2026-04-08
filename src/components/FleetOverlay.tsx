import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import FleetVideo from "./FleetVideo";
import { activities } from "@/content/siteContent";

const slideEase = [0.19, 1, 0.22, 1] as [number, number, number, number];

interface FleetOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const FleetOverlay = ({ isOpen, onClose }: FleetOverlayProps) => {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[105] bg-slate-950/38 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="fixed inset-0 z-[110] overflow-y-auto overscroll-contain md:overflow-hidden"
            initial="hidden"
            animate="visible"
            exit="hidden"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="min-h-full px-4 pb-8 pt-16 md:px-8 md:pb-10 md:pt-14">
              <div className="mx-auto max-w-[1600px]">
                <div className="mb-5 max-w-3xl md:mb-6">
                  <p className="text-[10px] tracking-[0.32em] text-accent">Activities</p>
                  <h2 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
                    Trincomalee Water Experiences
                  </h2>
                  <p className="mt-4 text-[11px] leading-relaxed tracking-[0.16em] text-white/68">
                    Dive, snorkel, and blue-water departures planned around conditions, comfort, and the best local
                    access windows for the day.
                  </p>
                </div>

                <div className="grid gap-5 md:hidden">
                  {activities.map((activity, i) => (
                    <motion.div
                      key={activity.name}
                      className="h-full"
                      initial={{ opacity: 0, y: 36 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.7, ease: slideEase, delay: i * 0.06 }}
                    >
                      <FleetVideo
                        src={activity.src}
                        name={activity.name}
                        description={activity.description}
                        specs={activity.specs}
                        poster={activity.poster}
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="hidden md:block">
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-16 bg-gradient-to-r from-slate-950/70 to-transparent" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-16 bg-gradient-to-l from-slate-950/70 to-transparent" />
                    <div className="overflow-x-auto pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      <div className="flex min-h-[75vh] items-end gap-6 pr-14 lg:min-h-[78vh] xl:gap-7">
                        {activities.map((activity, i) => {
                          const staggerOffset = i % 4 === 0 ? 0 : i % 4 === 1 ? 22 : i % 4 === 2 ? 44 : 26;

                          return (
                            <motion.div
                              key={activity.name}
                              className="snap-center h-[68vh] min-h-[36rem] w-[65vw] min-w-[26rem] max-w-[56rem] flex-shrink-0 lg:h-[70vh] xl:h-[72vh]"
                              style={{ marginTop: `${staggerOffset}px` }}
                              initial={{ opacity: 0, x: 46, y: 30 }}
                              animate={{ opacity: 1, x: 0, y: 0 }}
                              exit={{ opacity: 0, x: 26, y: 14 }}
                              transition={{ duration: 0.75, ease: slideEase, delay: i * 0.07 }}
                            >
                              <FleetVideo
                                src={activity.src}
                                name={activity.name}
                                description={activity.description}
                                specs={activity.specs}
                                poster={activity.poster}
                              />
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.button
            className="fixed right-4 top-5 z-[120] inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/72 px-4 py-3 text-[11px] tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(0,8,16,0.32)] backdrop-blur-xl transition-colors hover:bg-slate-900 md:right-8 md:top-8"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            <X className="h-4 w-4" />
            Close Activities
          </motion.button>
        </>
      )}
    </AnimatePresence>
  );
};

export default FleetOverlay;
