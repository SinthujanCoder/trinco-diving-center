import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircleMore, X } from "lucide-react";

interface FloatingAccessButtonsProps {
  whatsappNumber: string;
}

const FloatingAccessButtons = ({ whatsappNumber }: FloatingAccessButtonsProps) => {
  const [chatOpen, setChatOpen] = useState(false);
  const whatsappHref = `https://wa.me/${whatsappNumber}`;

  return (
    <>
      <AnimatePresence>
        {chatOpen ? (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            className="fixed bottom-40 left-4 z-[75] w-[min(24rem,calc(100vw-2rem))] rounded-[1.5rem] border border-white/15 bg-slate-950/88 p-5 shadow-[0_18px_50px_rgba(1,12,21,0.45)] backdrop-blur-2xl md:bottom-44 md:left-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.24em] text-accent">Live Chat</p>
                <h3 className="mt-2 font-serif text-2xl tracking-[0.12em] text-white">Coming Soon</h3>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white hover:text-slate-950"
                aria-label="Close live chat placeholder"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed tracking-[0.15em] text-white/70">
              This placeholder is ready for a real chat provider later. For now, use WhatsApp or the booking form and
              the team will reply with timings, activity options, and pickup details.
            </p>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <div className="fixed bottom-24 left-4 z-[74] flex flex-col gap-3 md:bottom-28 md:left-8">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-emerald-400/95 px-5 py-3 text-[11px] tracking-[0.22em] text-slate-950 shadow-[0_18px_40px_rgba(2,20,15,0.2)] transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-slate-950" />
          WhatsApp
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((current) => !current)}
          className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-slate-950/78 px-5 py-3 text-[11px] tracking-[0.22em] text-white shadow-[0_18px_40px_rgba(2,20,15,0.28)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-0.5"
        >
          <MessageCircleMore className="h-4 w-4" />
          Live Chat
        </button>
      </div>
    </>
  );
};

export default FloatingAccessButtons;
