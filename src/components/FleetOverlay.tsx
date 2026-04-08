import { motion, AnimatePresence } from "motion/react";
import FleetVideo from "./FleetVideo";

const VIDEO_URL = "https://pikaso.cdnpk.net/private/production/3822101633/802e6e4b-2153-4936-95ba-399380192202-0.mp4?token=exp=1775520000~hmac=4f96eccd6cbb48c06e27b5136096f4ab7708b3780ce5e55a845a605c79afc4ff";

const fleetData = [
  {
    name: "Ocean Eclipse",
    specs: [
      { label: "Length", value: "28 M" },
      { label: "Cruising Speed", value: "22 Knots" },
      { label: "Guests", value: "Up To 12" },
      { label: "Cabins", value: "4 En-Suite" },
    ],
  },
  {
    name: "Black Sovereign",
    specs: [
      { label: "Length", value: "24 M" },
      { label: "Top Speed", value: "45 Knots" },
      { label: "Hull", value: "Carbon Fiber & Kevlar" },
      { label: "Engines", value: "Twin V12 2000 HP" },
    ],
  },
  {
    name: "Azure Horizon",
    specs: [
      { label: "Length", value: "32 M" },
      { label: "Range", value: "1,500 Nautical Miles" },
      { label: "Guests", value: "14 + 5 Crew" },
      { label: "Deck", value: "Spacious Sun Deck With Jacuzzi" },
    ],
  },
];

const slideEase = [0.19, 1, 0.22, 1] as [number, number, number, number];

interface FleetOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const FleetOverlay = ({ isOpen, onClose }: FleetOverlayProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col md:flex-row"
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {fleetData.map((yacht, i) => (
              <motion.div
                key={yacht.name}
                className="flex-1"
                initial={{ x: "100vw" }}
                animate={{ x: 0 }}
                exit={{ x: "100vw" }}
                transition={{ duration: 1.56, ease: slideEase as unknown as number[], delay: i * 0.1 }}
              >
                <FleetVideo src={VIDEO_URL} name={yacht.name} specs={yacht.specs} />
              </motion.div>
            ))}
          </motion.div>
          <motion.button
            className="fixed top-8 right-8 z-[120] text-foreground mix-blend-difference tracking-widest text-sm uppercase font-serif cursor-pointer"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            Close
          </motion.button>
        </>
      )}
    </AnimatePresence>
  );
};

export default FleetOverlay;
