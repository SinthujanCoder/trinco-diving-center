import { type ReactNode, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";
import FloatingAccessButtons from "@/components/FloatingAccessButtons";
import RippleTrail from "@/components/RippleTrail";
import StaggeredMenu, { type MenuItem } from "@/components/StaggeredMenu";
import {
  HERO_POSTER_URL,
  HERO_VIDEO_URL,
  LOGO_URL,
  MOBILE_HERO_VIDEO_URL,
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
  mobileVideoUrl?: string;
}

const SiteLayout = ({
  children,
  ctaHref = "/book",
  ctaLabel = "Book A Dive",
  showCta = true,
  videoUrl = HERO_VIDEO_URL,
  mobileVideoUrl = MOBILE_HERO_VIDEO_URL,
}: SiteLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopVideoFailed, setDesktopVideoFailed] = useState(false);
  const [mobileVideoFailed, setMobileVideoFailed] = useState(false);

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
        alt="Aqualune by Rali ocean backdrop"
        className="fixed inset-0 z-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
        fetchpriority="high"
      />

      {!desktopVideoFailed ? (
        <video
          className="fixed inset-0 z-0 hidden h-full w-full object-cover transition-all md:block"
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
          onError={() => setDesktopVideoFailed(true)}
        />
      ) : null}

      {!mobileVideoFailed ? (
        <video
          className="fixed inset-0 z-0 h-full w-full object-cover md:hidden"
          src={mobileVideoUrl}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={HERO_POSTER_URL}
          onError={() => setMobileVideoFailed(true)}
        />
      ) : null}

      <div className="fixed inset-0 z-[1] bg-[linear-gradient(180deg,rgba(2,20,36,0.04)_0%,rgba(8,46,78,0.28)_45%,rgba(1,10,20,0.78)_100%)] md:bg-[linear-gradient(180deg,rgba(2,12,22,0.12)_0%,rgba(2,12,22,0.42)_45%,rgba(2,12,22,0.82)_100%)]" />

      <RippleTrail />

      <motion.button
        type="button"
        onClick={handleBrandClick}
        className="fixed left-4 top-4 z-[112] inline-flex items-center rounded-full border border-sky-200/45 bg-white px-3 py-2 text-[9px] tracking-[0.14em] text-sky-950 shadow-[0_14px_40px_rgba(1,20,36,0.16)] backdrop-blur-xl transition-[background,box-shadow,transform] duration-500 will-change-transform hover:bg-sky-50 sm:px-4 sm:text-[10px] sm:tracking-[0.24em] md:left-8 md:top-8 md:px-5 md:py-3 md:text-[11px] md:tracking-[0.32em]"
        aria-label="Return to homepage"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease }}
      >
        <img src={LOGO_URL} alt="" className="mr-2 h-7 w-7 rounded-full object-cover sm:mr-3" />
        <span>{SITE_BRAND_NAME}</span>
      </motion.button>

      <StaggeredMenu
        isOpen={menuOpen}
        items={menuItems}
        onToggle={() => setMenuOpen((current) => !current)}
      />

      {showCta ? (
        <div className="fixed bottom-7 right-4 z-[34] pointer-events-none md:bottom-8 md:right-8">
          <AnimatePresence>
            {!activitiesOpen && !menuOpen ? (
              <motion.button
                key="site-cta"
                type="button"
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="pointer-events-auto cursor-pointer bg-white px-5 py-3 font-serif text-[12px] font-normal tracking-[0.14em] text-sky-950 shadow-[0_16px_42px_rgba(2,18,36,0.22)] backdrop-blur-md transition-all duration-700 hover:bg-accent md:px-12 md:py-5 md:text-[18px]"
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
