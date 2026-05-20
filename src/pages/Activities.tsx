import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SiteLayout from "@/components/SiteLayout";
import { ACTIVITY_IMAGE_URLS } from "@/content/siteContent";
import { useIsMobile } from "@/hooks/use-mobile";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

type Activity = {
  name: string;
  description: string;
  src: string;
  poster: string;
  specs: { label: string; value: string }[];
};

const mainActivities: Activity[] = [
  {
    name: "Marine Scuba Diving",
    description: "Guided reef dives with Rali, clear briefings, and close underwater support.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-scuba-diver-underwater-seen-from-below-4436-large.mp4",
    poster: ACTIVITY_IMAGE_URLS[0],
    specs: [
      { label: "Duration", value: "1 Or 2 Dives" },
      { label: "Level", value: "Open Water +" },
      { label: "Group", value: "Max 6 Divers" },
      { label: "Best For", value: "Reef Life" },
    ],
  },
  {
    name: "Cave Diving",
    description: "Advanced overhead-style route planning for qualified divers only.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-underwater-diver-free-falling-in-the-sea-42995-large.mp4",
    poster: ACTIVITY_IMAGE_URLS[1],
    specs: [
      { label: "Duration", value: "Site Based" },
      { label: "Level", value: "Advanced +" },
      { label: "Group", value: "Max 4 Divers" },
      { label: "Best For", value: "Caverns" },
    ],
  },
  {
    name: "Wreck Diving",
    description: "Boat-based wreck profiles with depth, gas, and current checks before entry.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-close-shot-of-a-group-of-fish-in-the-ocean-42980-large.mp4",
    poster: ACTIVITY_IMAGE_URLS[2],
    specs: [
      { label: "Duration", value: "Boat Dive" },
      { label: "Level", value: "Advanced" },
      { label: "Group", value: "Max 5 Divers" },
      { label: "Best For", value: "Wreck Sites" },
    ],
  },
  {
    name: "Deep Reef Diving",
    description: "Clean descent plans for deeper reef walls, blue water, and better visibility windows.",
    src: "https://assets.mixkit.co/videos/preview/mixkit-scuba-diver-underwater-seen-from-below-4436-large.mp4",
    poster: ACTIVITY_IMAGE_URLS[3],
    specs: [
      { label: "Duration", value: "1 Dive" },
      { label: "Level", value: "Advanced +" },
      { label: "Group", value: "Max 4 Divers" },
      { label: "Best For", value: "Depth" },
    ],
  },
];

interface PanelProps {
  activity: Activity;
  isMobile: boolean;
  delay: number;
}

const ActivityPanel = ({ activity, isMobile, delay }: PanelProps) => {
  const [active, setActive] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) {
      return;
    }

    if (active) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, [active, videoFailed]);

  return (
    <motion.article
      className={`group relative overflow-hidden border-white/12 bg-slate-950/40 ${
        isMobile ? "h-[min(82vh,52rem)] w-[min(86vw,36rem)] border" : "h-full w-full border-r last:border-r-0"
      }`}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.62, ease, delay }}
      onMouseEnter={() => {
        if (!isMobile) {
          setActive(true);
        }
      }}
      onMouseLeave={() => {
        if (!isMobile) {
          setActive(false);
        }
      }}
      onClick={() => {
        if (isMobile) {
          setActive((current) => !current);
        }
      }}
    >
      {imageFailed ? (
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_68%_12%,rgba(112,178,214,0.36),rgba(17,44,72,0.96))]" />
      ) : (
        <img
          src={activity.poster}
          alt={activity.name}
          className="absolute inset-0 h-full w-full object-cover"
          loading={isMobile ? "eager" : "lazy"}
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      )}

      {active && !videoFailed ? (
        <video
          ref={videoRef}
          src={activity.src}
          poster={activity.poster}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload={isMobile ? "none" : "auto"}
          onError={() => setVideoFailed(true)}
        />
      ) : null}

      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 0.24 : 0.52,
          background:
            "linear-gradient(180deg, rgba(4,18,32,0.1) 0%, rgba(4,18,32,0.28) 45%, rgba(4,18,32,0.86) 100%)",
        }}
      />

      <div className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-20 md:px-5 md:pb-5">
        <h2 className="font-serif text-2xl tracking-[0.08em] text-white md:text-[2rem]">{activity.name}</h2>

        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              transition={{ duration: 0.34, ease }}
              className="mt-3"
            >
              <p className="text-[10px] tracking-[0.15em] text-white/84">{activity.description}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {activity.specs.map((spec) => (
                  <div key={spec.label} className="border border-white/15 bg-slate-950/30 p-2 backdrop-blur-sm">
                    <p className="text-[8px] tracking-[0.18em] text-accent">{spec.label}</p>
                    <p className="mt-1 text-[9px] tracking-[0.12em] text-white">{spec.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : isMobile ? (
            <motion.p
              key="hint"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.25 }}
              className="mt-2 text-[10px] tracking-[0.2em] text-white/68"
            >
              TAP TO VIEW DETAILS
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

const Activities = () => {
  const isMobile = useIsMobile();

  return (
    <SiteLayout showCta={false}>
      <main className={`relative w-full overflow-x-hidden bg-slate-950 ${isMobile ? "min-h-screen" : "h-screen overflow-hidden"}`}>
        <div className="absolute inset-0 z-[1] bg-slate-950" />

        {isMobile ? (
          <section className="relative z-[2] flex flex-col items-center gap-10 px-4 py-20">
            {mainActivities.map((activity, index) => (
              <ActivityPanel key={activity.name} activity={activity} isMobile delay={index * 0.05} />
            ))}
          </section>
        ) : (
          <section className="relative z-[2] h-full w-full overflow-hidden">
            <div className="grid h-full w-full grid-cols-4 overflow-hidden">
              {mainActivities.map((activity, index) => (
                <ActivityPanel key={activity.name} activity={activity} isMobile={false} delay={index * 0.06} />
              ))}
            </div>
          </section>
        )}
      </main>
    </SiteLayout>
  );
};

export default Activities;
