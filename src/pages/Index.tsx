import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import RippleTrail from "@/components/RippleTrail";
import HeroText from "@/components/HeroText";
import StaggeredMenu from "@/components/StaggeredMenu";
import FleetOverlay from "@/components/FleetOverlay";

const VIDEO_URL =
  "https://pikaso.cdnpk.net/private/production/3822101633/802e6e4b-2153-4936-95ba-399380192202-0.mp4?token=exp=1775520000~hmac=4f96eccd6cbb48c06e27b5136096f4ab7708b3780ce5e55a845a605c79afc4ff";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const textVariants = {
  hidden: { opacity: 0, y: 40, transition: { duration: 0.48, ease } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.96, ease } },
};

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [fleetOpen, setFleetOpen] = useState(false);

  const heroVisible = !fleetOpen;

  return (
    <div className="relative min-h-screen w-full bg-background overflow-hidden font-sans uppercase">
      {/* Background Video */}
      <video
        className="fixed inset-0 z-0 w-full h-full object-cover transition-all"
        style={{
          filter: fleetOpen ? "blur(100px)" : "blur(0px)",
          transitionDuration: fleetOpen ? "1.56s" : "1.3s",
          transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
        }}
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Main content */}
      <div className="fixed inset-0 z-20 pointer-events-none">
        <AnimatePresence>
          {heroVisible && <HeroText visible={heroVisible} />}
        </AnimatePresence>
      </div>

      {/* Ripple trail */}
      <RippleTrail />

      {/* Menu */}
      <StaggeredMenu
        isOpen={menuOpen}
        onToggle={() => setMenuOpen((p) => !p)}
        onFleetOpen={() => setFleetOpen(true)}
      />

      {/* JOIN THE CLUB button */}
      <div className="fixed bottom-8 right-8 z-50 pointer-events-none">
        <AnimatePresence>
          {heroVisible && (
            <motion.button
              variants={textVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className={`pointer-events-auto px-6 py-3 text-[13px] md:px-12 md:py-5 md:text-[18px] font-normal tracking-[0.15em] backdrop-blur-md transition-all duration-700 cursor-pointer font-serif ${
                menuOpen
                  ? "bg-accent text-accent-foreground hover:bg-foreground hover:text-background hidden md:block"
                  : "bg-foreground text-background hover:bg-accent"
              }`}
              style={{
                transform: menuOpen ? "translateX(calc(-1 * clamp(260px, 38vw, 420px)))" : "translateX(0)",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              JOIN THE&nbsp;&nbsp;CLUB
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Fleet Overlay */}
      <FleetOverlay isOpen={fleetOpen} onClose={() => setFleetOpen(false)} />
    </div>
  );
};

export default Index;
