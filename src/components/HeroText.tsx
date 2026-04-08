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
  return (
    <motion.div
      className="absolute top-[96px] left-[20px] md:left-[96px] flex flex-col items-start pointer-events-none"
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <h1 className="text-[64px] md:text-[140px] font-normal leading-none drop-shadow-2xl tracking-normal uppercase font-serif">
        {["Master The", null, "Embrace The", null].map((line, i) => {
          const lines = ["Master The", "Elements.", "Embrace The", "Ocean"];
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
        className="mt-8 ml-0 md:ml-[35%] translate-x-0 md:translate-x-[100px] text-[10px] md:text-xs font-normal w-[260px] text-left md:text-justify leading-relaxed drop-shadow-md tracking-widest uppercase"
      >
        JOIN AN EXCLUSIVE COMMUNITY OF SAILORS. WHETHER YOU CRAVE THE THRILL OF THE OPEN SEA OR THE SERENITY OF A SUNSET CRUISE, YOUR NEXT GREAT ADVENTURE STARTS HERE.
      </motion.p>
    </motion.div>
  );
};

export default HeroText;
