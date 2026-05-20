import { AnimatePresence, motion } from "motion/react";
import HeroText from "@/components/HeroText";
import SiteLayout from "@/components/SiteLayout";
import { HOME_IMAGE_URLS, highlightItems, whyDiveCards } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const underwaterFrames = [
  {
    title: "Reef",
    src: HOME_IMAGE_URLS[0],
  },
  {
    title: "Coral",
    src: HOME_IMAGE_URLS[1],
  },
  {
    title: "Blue",
    src: HOME_IMAGE_URLS[2],
  },
  {
    title: "Dive",
    src: HOME_IMAGE_URLS[3],
  },
  {
    title: "Life",
    src: HOME_IMAGE_URLS[4],
  },
  {
    title: "Drift",
    src: HOME_IMAGE_URLS[5],
  },
];

const Index = () => {
  return (
    <SiteLayout>
      {({ activitiesOpen }) => (
        <>
          <section className="relative flex min-h-screen items-end overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pb-12">
            <AnimatePresence>{!activitiesOpen && <HeroText visible={!activitiesOpen} />}</AnimatePresence>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={sectionVariants}
              className="relative ml-auto mr-0 w-full max-w-sm border border-white/15 bg-slate-950/24 p-5 backdrop-blur-md md:mr-20 md:p-6"
            >
              <p className="text-[10px] tracking-[0.28em] text-accent">Sri Lanka Dive Experiences</p>
              <p className="mt-4 text-[11px] leading-relaxed tracking-[0.16em] text-white/76">
                Luxury underwater trips with Rali: safe, calm, and planned around the best coast for the season.
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-3">
                {highlightItems.map((item) => (
                  <div key={item.label} className="border-t border-white/15 pt-4">
                    <p className="text-[10px] tracking-[0.22em] text-white/50">{item.label}</p>
                    <p className="mt-2 text-sm tracking-[0.16em] text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          <main className="px-4 pb-12 md:px-8">
            <motion.section
              className="border border-white/10 bg-slate-950/58 px-5 py-8 backdrop-blur-lg md:px-8 md:py-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.32em] text-accent">Underwater Preview</p>
                  <h2 className="mt-3 font-serif text-3xl tracking-[0.08em] text-white md:text-5xl">
                    Clear Water. Clean Planning.
                  </h2>
                </div>
                <p className="max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-white/68">
                  Fast-loading free ocean visuals keep the page alive without covering the background video.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
                {underwaterFrames.map((item, index) => (
                  <motion.figure
                    key={item.title}
                    className="group relative aspect-[4/5] overflow-hidden border border-white/10 bg-slate-900/60"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.04, duration: 0.45, ease }}
                  >
                    <img
                      src={item.src}
                      alt={`${item.title} underwater diving scene`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <figcaption className="absolute bottom-3 left-3 text-[10px] tracking-[0.28em] text-white">
                      {item.title}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {whyDiveCards.map((item, index) => (
                  <motion.article
                    key={item.title}
                    className="border border-white/10 bg-slate-900/50 p-5"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.08, duration: 0.7, ease }}
                  >
                    <p className="text-[10px] tracking-[0.26em] text-accent">{item.eyebrow}</p>
                    <h3 className="mt-4 font-serif text-2xl tracking-[0.12em] text-white">{item.title}</h3>
                    <p className="mt-4 text-[11px] leading-relaxed tracking-[0.16em] text-white/66">
                      {item.description}
                    </p>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          </main>
        </>
      )}
    </SiteLayout>
  );
};

export default Index;
