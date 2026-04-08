import { motion } from "motion/react";
import SiteLayout from "@/components/SiteLayout";
import { contactDetails } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const Contact = () => {
  return (
    <SiteLayout ctaHref="/book" ctaLabel="View Dive Options">
      <main className="px-4 pb-12 pt-28 md:px-8 md:pt-36">
        <motion.section
          className="grid gap-6 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(2,12,22,0.88),rgba(2,12,22,0.96))] px-5 py-12 backdrop-blur-xl md:grid-cols-[1fr_0.9fr] md:px-8 md:py-16"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div>
            <p className="text-[10px] tracking-[0.32em] text-accent">Contact</p>
            <h1 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
              Talk To The Dive Desk
            </h1>
            <p className="mt-6 max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-white/72">
              Send certification details, preferred dates, and whether you need rental equipment. We will match you
              with the right Trincomalee activity, sea state, and visibility window.
            </p>
          </div>

          <div className="grid gap-4">
            {contactDetails.map((item, index) => (
              <motion.article
                key={item.label}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease }}
              >
                <p className="text-[10px] tracking-[0.22em] text-white/55">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="mt-2 block text-sm tracking-[0.16em] text-white">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 text-sm tracking-[0.16em] text-white">{item.value}</p>
                )}
              </motion.article>
            ))}
          </div>
        </motion.section>
      </main>
    </SiteLayout>
  );
};

export default Contact;
