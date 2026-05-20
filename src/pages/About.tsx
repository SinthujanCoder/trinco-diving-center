import { useState } from "react";
import { motion } from "motion/react";
import SiteLayout from "@/components/SiteLayout";
import { ABOUT_IMAGE_URL, aboutValues } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const About = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <SiteLayout>
      <main className="h-[100svh] overflow-hidden px-4 pb-4 pt-24 md:px-8 md:pb-8 md:pt-28">
        <motion.section
          className="grid h-full grid-rows-[34%_1fr] gap-4 overflow-hidden border border-white/10 bg-slate-950/68 px-4 py-5 backdrop-blur-xl md:grid-cols-[0.88fr_1.12fr] md:grid-rows-none md:gap-6 md:px-8 md:py-8"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div className="min-h-0 overflow-hidden border border-white/10">
            <img
              src={imageFailed ? ABOUT_IMAGE_URL : ABOUT_IMAGE_URL}
              alt="Rali, PADI Pro Instructor for Aqualune by Rali"
              className="h-full min-h-0 w-full object-cover"
              loading="eager"
              onError={() => setImageFailed(true)}
            />
          </div>
          <div className="min-h-0 overflow-hidden">
            <p className="text-[10px] tracking-[0.32em] text-accent">About</p>
            <h1 className="mt-2 font-serif text-3xl tracking-[0.08em] text-white md:text-5xl">
              Hey, I'm Rali
            </h1>
            <p className="mt-4 max-w-2xl text-[11px] leading-relaxed tracking-[0.16em] text-white/76 md:text-xs">
              Aqualune by Rali creates trusted, safe, luxury dive experiences across Sri Lanka's East, West, and South
              coasts.
            </p>
            <div className="mt-5 grid gap-3 text-[11px] tracking-[0.18em] text-white/78 md:grid-cols-2">
              <p className="border border-white/10 bg-white/5 p-3">PADI Pro Instructor</p>
              <p className="border border-white/10 bg-white/5 p-3">12+ Specialties</p>
              <p className="border border-white/10 bg-white/5 p-3">Trusted, Safe, Luxury</p>
              <p className="border border-white/10 bg-white/5 p-3">East, West, South Coasts</p>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {aboutValues.map((item, index) => (
                <motion.article
                  key={item.title}
                  className="border border-white/10 bg-white/5 p-3 md:p-4"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.6, ease }}
                >
                  <p className="text-[9px] tracking-[0.22em] text-white/55 md:text-[10px]">{item.title}</p>
                  <p className="mt-2 text-[11px] leading-relaxed tracking-[0.12em] text-white md:text-xs">{item.body}</p>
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
