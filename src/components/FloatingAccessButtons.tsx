import { motion } from "motion/react";
import { MessageCircleMore } from "lucide-react";

interface FloatingAccessButtonsProps {
  whatsappNumber: string;
}

const FloatingAccessButtons = ({ whatsappNumber }: FloatingAccessButtonsProps) => {
  const whatsappHref = `https://wa.me/${whatsappNumber}`;

  return (
    <motion.a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 left-4 z-[120] inline-flex items-center gap-3 rounded-full border border-emerald-900/10 bg-emerald-400 px-5 py-3 text-[11px] tracking-[0.22em] text-slate-950 shadow-[0_18px_40px_rgba(2,20,15,0.24)] backdrop-blur-xl transition-[background,box-shadow,transform] duration-500 will-change-transform hover:-translate-y-0.5 hover:bg-white md:bottom-8 md:left-8"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36 }}
    >
      <MessageCircleMore className="h-4 w-4" />
      WhatsApp
    </motion.a>
  );
};

export default FloatingAccessButtons;
