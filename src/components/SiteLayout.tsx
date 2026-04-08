import { type ReactNode, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";
import FloatingAccessButtons from "@/components/FloatingAccessButtons";
import RippleTrail from "@/components/RippleTrail";
import StaggeredMenu, { type MenuItem } from "@/components/StaggeredMenu";
import {
  HERO_POSTER_URL,
  HERO_VIDEO_URL,
  SITE_BRAND_NAME,
  WHATSAPP_NUMBER,
} from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const textVariants = {
  hidden: { opacity: 0, y: 40, transition: { duration: 0.48, ease } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.96, ease } },
};

interface SiteLayoutProps {
  children: ReactNode | ((state: { activitiesOpen: boolean }) => ReactNode);
  ctaHref?: string;
  ctaLabel?: string;
  showCta?: boolean;
  videoUrl?: string;
}

const SiteLayout = ({
  children,
  ctaHref = "/book",
  ctaLabel = "Book A Dive",
  showCta = true,
  videoUrl = HERO_VIDEO_URL,
}: SiteLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const activitiesOpen = false;

  const menuItems: MenuItem[] = useMemo(
    () => [
      { label: "Dive Home", href: "/" },
      { label: "Activities", href: "/activities" },
      { label: "Gallery", href: "/gallery" },
      { label: "Book", href: "/book" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    []
  );

  const content =
    typeof children === "function" ? children({ activitiesOpen }) : children;

  const handleBrandClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }

    navigate("/");
  };

  const handleCtaClick = () => {
    navigate(ctaHref);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background font-sans uppercase">
      <img
        src={HERO_POSTER_URL}
        alt="Trincomalee diving center ocean backdrop"
        className="fixed inset-0 z-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
        fetchpriority="high"
      />

      {!videoFailed ? (
        <video
          className="fixed inset-0 z-0 h-full w-full object-cover transition-all"
          style={{
            filter: activitiesOpen ? "blur(100px)" : "blur(0px)",
            transitionDuration: activitiesOpen ? "1.56s" : "1.3s",
            transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
          }}
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={HERO_POSTER_URL}
          onError={() => setVideoFailed(true)}
        />
      ) : null}

      <div className="fixed inset-0 z-[1] bg-[linear-gradient(180deg,rgba(2,12,22,0.18)_0%,rgba(2,12,22,0.5)_45%,rgba(2,12,22,0.9)_100%)]" />

      <RippleTrail />

      <button
        type="button"
        onClick={handleBrandClick}
        className="fixed left-4 top-4 z-[52] inline-flex items-center rounded-full border border-white/10 bg-slate-950/42 px-4 py-2 text-[10px] tracking-[0.28em] text-white/90 backdrop-blur-xl transition-colors hover:bg-slate-950/64 hover:text-white md:left-8 md:top-8 md:px-5 md:py-3 md:text-[11px] md:tracking-[0.32em]"
        aria-label="Return to homepage"
      >
        {SITE_BRAND_NAME}
      </button>

      <StaggeredMenu
        isOpen={menuOpen}
        items={menuItems}
        onToggle={() => setMenuOpen((current) => !current)}
      />

      {showCta ? (
        <div className="fixed bottom-8 right-8 z-[34] pointer-events-none">
          <AnimatePresence>
            {!activitiesOpen && !menuOpen ? (
              <motion.button
                key="site-cta"
                type="button"
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="pointer-events-auto cursor-pointer bg-foreground px-6 py-3 font-serif text-[13px] font-normal tracking-[0.15em] text-background backdrop-blur-md transition-all duration-700 hover:bg-accent md:px-12 md:py-5 md:text-[18px]"
                style={{
                  transform: "translateX(0)",
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                onClick={handleCtaClick}
              >
                {ctaLabel}
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}

      <div className="relative z-20">{content}</div>

      <FloatingAccessButtons whatsappNumber={WHATSAPP_NUMBER} />
    </div>
  );
};

export default SiteLayout;
