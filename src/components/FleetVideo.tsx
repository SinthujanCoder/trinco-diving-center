import { useState, useRef } from "react";
import { motion } from "motion/react";

interface FleetVideoProps {
  src: string;
  name: string;
  specs: { label: string; value: string }[];
}

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const specVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease },
  }),
};

const FleetVideo = ({ src, name, specs }: FleetVideoProps) => {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnter = () => {
    setHovered(true);
    videoRef.current?.play();
  };
  const handleLeave = () => {
    setHovered(false);
    videoRef.current?.pause();
  };

  return (
    <div
      className="relative flex-1 h-[85vh] md:h-full overflow-hidden cursor-pointer border-r border-foreground/10 last:border-r-0"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <video
        ref={videoRef}
        src={src}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
      />
      <div
        className="absolute inset-0 bg-background/60 transition-opacity duration-500"
        style={{ opacity: hovered ? 0.3 : 0.6 }}
      />
      <div className="absolute bottom-8 left-8 right-8">
        <h3 className="text-2xl md:text-3xl font-serif uppercase tracking-widest mb-6">{name}</h3>
        {hovered && (
          <div className="grid grid-cols-2 gap-4">
            {specs.map((spec, i) => (
              <motion.div
                key={spec.label}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={specVariants}
              >
                <p className="text-[10px] tracking-widest text-accent uppercase">{spec.label}</p>
                <p className="text-xs tracking-wider uppercase mt-1">{spec.value}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FleetVideo;
