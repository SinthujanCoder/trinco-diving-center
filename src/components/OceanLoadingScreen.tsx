import { AnimatePresence, motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const words = ["Dive", "Explore", "Discover"] as const;

interface OceanLoadingScreenProps {
  isVisible: boolean;
  progress: number;
}

const OceanLoadingScreen = ({ isVisible, progress }: OceanLoadingScreenProps) => {
  const safeProgress = Math.max(0, Math.min(100, Math.round(progress)));
  const wordIndex = Math.min(words.length - 1, Math.floor((safeProgress / 100) * words.length));
  const activeWord = words[wordIndex];

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="ocean-loader"
          className="fixed inset-0 z-[220] overflow-hidden"
          style={{
            background:
              "radial-gradient(120% 140% at 10% 8%, rgba(123,173,212,0.32) 0%, rgba(18,46,76,0.92) 42%, rgba(13,34,58,0.98) 100%)",
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_16%,rgba(138,199,224,0.2),transparent_52%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(194,228,243,0.07)_0%,rgba(13,34,58,0)_36%,rgba(13,34,58,0.48)_100%)]" />

          <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-10">
            <motion.p
              className="text-[10px] tracking-[0.32em] text-[#e4f2ff]/82 md:text-[11px]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease }}
            >
              DIVE SINTHU - TRINCOMALEE
            </motion.p>

            <div className="flex flex-1 items-center justify-center">
              <div className="text-center">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={activeWord}
                    className="font-serif text-[clamp(2.2rem,8vw,7.5rem)] leading-none tracking-[0.08em] text-[#f0f8ff]"
                    initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                    transition={{ duration: 0.55, ease }}
                  >
                    {activeWord}
                  </motion.h2>
                </AnimatePresence>
                <motion.p
                  className="mt-4 text-[10px] tracking-[0.26em] text-[#d7e8f5]/72 md:text-[11px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.16, ease }}
                >
                  Ocean-Guided Experiences
                </motion.p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-end justify-end">
                <motion.p
                  className="font-serif text-3xl tracking-[0.14em] text-[#eff8ff] md:text-4xl"
                  key={safeProgress}
                  initial={{ opacity: 0.56, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, ease }}
                >
                  {String(safeProgress).padStart(3, "0")}
                </motion.p>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#27496a]/62">
                <motion.div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#7ec8f0_0%,#c9ecff_100%)] shadow-[0_0_14px_rgba(144,212,244,0.42)]"
                  style={{ width: `${safeProgress}%` }}
                  transition={{ duration: 0.3, ease }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default OceanLoadingScreen;
