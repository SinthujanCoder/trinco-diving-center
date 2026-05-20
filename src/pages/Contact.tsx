import { motion } from "motion/react";
import { Instagram, MapPin, Phone } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { CONTACT_IMAGE_URL, contactDetails } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const Contact = () => {
  const icons = [Instagram, Phone, MapPin];

  return (
    <SiteLayout ctaHref="/book" ctaLabel="View Dive Options">
      <main className="px-4 pb-12 pt-28 md:px-8 md:pt-36">
        <motion.section
          className="grid gap-6 overflow-hidden border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(201,232,255,0.78))] px-5 py-8 text-sky-950 shadow-[0_24px_70px_rgba(2,20,36,0.24)] backdrop-blur-md md:grid-cols-[0.95fr_1.05fr] md:px-8 md:py-10"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div>
            <p className="text-[10px] tracking-[0.32em] text-sky-600">Contact</p>
            <h1 className="mt-3 font-serif text-4xl tracking-[0.08em] text-sky-950 md:text-6xl">
              Contact Rali
            </h1>
            <p className="mt-6 max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-sky-950/72">
              Message Aqualune by Rali for safe, trusted, luxury underwater diving across Sri Lanka.
            </p>
            <figure className="mt-6 aspect-[16/10] overflow-hidden border border-white/50 bg-sky-950 md:aspect-[16/9]">
              <img
                src={CONTACT_IMAGE_URL}
                alt="Blue underwater dive scene for Aqualune contact"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>

          <div className="grid gap-4">
            {contactDetails.map((item, index) => {
              const Icon = icons[index] ?? MapPin;

              return (
              <motion.article
                key={item.label}
                className="border border-sky-200/70 bg-white/68 p-5 shadow-[0_12px_36px_rgba(14,89,128,0.12)] backdrop-blur-sm"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease }}
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-sky-200 bg-sky-500 text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-[10px] tracking-[0.22em] text-sky-700">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="mt-2 block break-words text-sm tracking-[0.12em] text-sky-950">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 text-sm tracking-[0.12em] text-sky-950">{item.value}</p>
                )}
              </motion.article>
              );
            })}
          </div>
        </motion.section>
      </main>
    </SiteLayout>
  );
};

export default Contact;
