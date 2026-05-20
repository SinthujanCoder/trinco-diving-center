import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const textVariants = {
  hidden: { opacity: 0, y: 40, transition: { duration: 0.48, ease } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.96, ease } },
};

const containerVariants = {
  visible: { transition: { staggerChildren: 0.12 } },
  hidden: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
};

interface HeroTextProps {
  visible: boolean;
}

const HeroText = ({ visible }: HeroTextProps) => {
  const lines = ["AQUALUNE", "BY RALI", "Dive Safe", "Dive Deep"];

  return (
    <motion.div
      className="pointer-events-none absolute left-[18px] top-[112px] flex flex-col items-start md:left-[96px] md:top-[96px]"
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <h1 className="font-serif text-[48px] font-normal uppercase leading-none tracking-normal text-white drop-shadow-2xl sm:text-[56px] md:text-[132px]">
        {[0, 1, 2, 3].map((_, i) => {
          const isItalic = i === 1 || i === 3;
          return (
            <div key={i} className="overflow-hidden">
              <motion.div variants={textVariants} className={isItalic ? "italic" : ""}>
                {lines[i]}
              </motion.div>
            </div>
          );
        })}
      </h1>
      <motion.p
        variants={textVariants}
        className="ml-0 mt-6 w-[260px] translate-x-0 bg-white/86 px-4 py-3 text-left text-[9px] font-normal uppercase leading-relaxed tracking-widest text-sky-950 shadow-[0_14px_36px_rgba(3,20,36,0.16)] backdrop-blur-md md:ml-[35%] md:mt-8 md:w-[340px] md:translate-x-[100px] md:bg-transparent md:p-0 md:text-justify md:text-xs md:text-white md:drop-shadow-md md:backdrop-blur-0"
      >
        PADI PRO INSTRUCTOR. TRUSTED, SAFE, LUXURY DIVE EXPERIENCES ACROSS SRI LANKA.
      </motion.p>
    </motion.div>
  );
};

export default HeroText;
