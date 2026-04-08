import { AnimatePresence, motion } from "motion/react";
import HeroText from "@/components/HeroText";
import SiteLayout from "@/components/SiteLayout";
import { highlightItems, whyDiveCards } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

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
              className="relative ml-auto mr-0 w-full max-w-md rounded-[2rem] border border-white/15 bg-slate-950/30 p-6 backdrop-blur-xl md:mr-20 md:p-8"
            >
              <p className="text-[10px] tracking-[0.28em] text-accent">Trincomalee Reef Training</p>
              <p className="mt-4 text-[11px] leading-relaxed tracking-[0.16em] text-white/76">
                From Pigeon Island reef dives to coached freedive sessions and Nilaveli snorkel runs, Reef-Line helps
                new and returning ocean lovers build skill in Trincomalee with clear systems and a studio-like level
                of attention.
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
              className="rounded-[2rem] border border-white/10 bg-slate-950/70 px-5 py-12 backdrop-blur-xl md:px-8 md:py-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.32em] text-accent">Why Dive With Us</p>
                  <h2 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
                    Practical Support, Premium Feel
                  </h2>
                </div>
                <p className="max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-white/68">
                  Built for guests who want Trincomalee diving and ocean planning to feel clear, safe, and beautifully
                  handled from first message to final boat return.
                </p>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {whyDiveCards.map((item, index) => (
                  <motion.article
                    key={item.title}
                    className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-5"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.08, duration: 0.7, ease }}
                  >
                    <p className="text-[10px] tracking-[0.26em] text-accent">{item.eyebrow}</p>
                    <h3 className="mt-4 font-serif text-3xl tracking-[0.12em] text-white">{item.title}</h3>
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
