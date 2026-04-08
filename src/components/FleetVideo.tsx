import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface FleetVideoProps {
  src: string;
  name: string;
  description: string;
  specs: { label: string; value: string }[];
  poster?: string;
}

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const specVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease },
  }),
};

const FleetVideo = ({ src, name, description, specs, poster }: FleetVideoProps) => {
  const isMobile = useIsMobile();
  const isDesktop = !isMobile;
  const [active, setActive] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaPoster = useMemo(
    () =>
      poster ??
      "https://images.unsplash.com/photo-1682686580391-615b1f28e479?auto=format&fit=crop&q=80&w=1400",
    [poster],
  );

  useEffect(() => {
    const video = videoRef.current;

    if (!video || videoFailed) {
      return;
    }

    if (active) {
      void video.play().catch(() => undefined);
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, [active, videoFailed]);

  const handleEnter = () => {
    if (isMobile) {
      return;
    }

    setActive(true);
  };

  const handleLeave = () => {
    if (isMobile) {
      return;
    }

    setActive(false);
  };

  const handleActivate = () => {
    if (!isMobile) {
      return;
    }

    setActive((current) => !current);
  };

  return (
    <div
      className="group relative h-full min-h-[38rem] overflow-hidden rounded-[2rem] border border-white/12 bg-slate-950/45 shadow-[0_26px_65px_rgba(1,11,18,0.32)] cursor-pointer xl:min-h-[42rem] xl:rounded-[2.5rem]"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={handleActivate}
    >
      {videoFailed ? (
        imageFailed ? (
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_75%_12%,rgba(112,178,214,0.34),rgba(17,44,72,0.96))]" />
        ) : (
          <img
            src={mediaPoster}
            alt={name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )
      ) : (
        <video
          ref={videoRef}
          src={src}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload={isMobile ? "none" : "metadata"}
          poster={mediaPoster}
          onError={() => setVideoFailed(true)}
        />
      )}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 0.21 : 0.46,
          background:
            "linear-gradient(180deg, rgba(4,18,32,0.08) 0%, rgba(4,18,32,0.32) 50%, rgba(4,18,32,0.84) 100%)",
        }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 max-h-full overflow-y-auto px-6 pb-8 pt-24 md:px-8"
        animate={{ y: active ? 0 : isMobile ? 0 : 12 }}
        transition={{ duration: 0.42, ease }}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="mb-3 text-[10px] tracking-[0.28em] text-accent uppercase">Signature Activity</p>
          {isMobile ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/40 px-3 py-1.5 text-[9px] tracking-[0.18em] text-white/76">
              <Play className="h-3 w-3" />
              {active ? "Tap To Hide" : "Tap To Reveal"}
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/40 px-3 py-1.5 text-[9px] tracking-[0.18em] text-white/76">
              <Play className="h-3 w-3" />
              Hover To Reveal
            </div>
          )}
        </div>
        <h3 className="text-2xl md:text-[2.1rem] font-serif uppercase tracking-widest mb-1">{name}</h3>
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease }}
              style={{ filter: "blur(0px)" }}
            >
              <p className="max-w-md text-[11px] uppercase tracking-[0.18em] leading-relaxed text-white/80">
                {description}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 md:max-w-[90%]">
                {specs.map((spec, i) => (
                  <motion.div
                    key={spec.label}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    variants={specVariants}
                  >
                    <p className="text-[10px] tracking-widest text-accent uppercase">{spec.label}</p>
                    <p className="mt-1 text-xs tracking-wider uppercase">{spec.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8, filter: "blur(3px)" }}
              transition={{ duration: 0.28, ease }}
              style={{ filter: "blur(0px)" }}
            >
              <p className="max-w-md text-[10px] uppercase tracking-[0.22em] leading-relaxed text-white/62">
                {isMobile ? "Tap To Open Dive Details" : "Hover To Reveal Dive Plan"}
              </p>
              {isDesktop && (
                <div className="mt-3 h-1.5 w-20 rounded-full bg-white/22" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default FleetVideo;
