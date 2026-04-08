import { useState } from "react";
import { motion } from "motion/react";
import SiteLayout from "@/components/SiteLayout";
import { aboutValues } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const About = () => {
  const [imageFailed, setImageFailed] = useState(false);
  const aboutImageUrl =
    "https://images.unsplash.com/photo-1544551763-ced7a5f51b37?auto=format&fit=crop&q=80&w=1600";
  const aboutFallbackUrl =
    "https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?auto=format&fit=crop&q=80&w=1400";

  return (
    <SiteLayout>
      <main className="h-screen overflow-hidden px-4 pb-4 pt-24 md:px-8 md:pb-8 md:pt-28">
        <motion.section
          className="grid h-full gap-6 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 px-5 py-8 backdrop-blur-xl md:grid-cols-[0.95fr_1.05fr] md:px-8 md:py-10"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
            <img
              src={imageFailed ? aboutFallbackUrl : aboutImageUrl}
              alt="Dive Sinthu Trincomalee diving center illustration"
              className="h-full min-h-[320px] w-full object-cover"
              loading="eager"
              onError={() => setImageFailed(true)}
            />
          </div>
          <div>
            <p className="text-[10px] tracking-[0.32em] text-accent">About</p>
            <h1 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
              Small Teams, Serious Ocean Care
            </h1>
            <p className="mt-6 text-[11px] leading-relaxed tracking-[0.16em] text-white/72">
              Reef-Line is a boutique Trincomalee diving center shaped around calm coaching, reef etiquette, and
              repeatable systems. We keep departures intentionally small so every diver gets briefed well, watched
              closely, and leaves with more confidence than they arrived with.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {aboutValues.map((item, index) => (
                <motion.article
                  key={item.title}
                  className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.6, ease }}
                >
                  <p className="text-[10px] tracking-[0.22em] text-white/55">{item.title}</p>
                  <p className="mt-2 text-sm tracking-[0.14em] text-white">{item.body}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>
      </main>
    </SiteLayout>
  );
};

export default About;
