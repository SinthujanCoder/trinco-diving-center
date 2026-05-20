import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { useLocation, useNavigate } from "react-router-dom";
import { Instagram, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/content/siteContent";

export interface MenuItem {
  label: string;
  href?: string;
  onSelect?: () => void;
}

interface SocialItem {
  label: string;
  href: string;
  icon: "instagram" | "youtube" | "whatsapp";
}

interface StaggeredMenuProps {
  isOpen: boolean;
  items: MenuItem[];
  onToggle: () => void;
  socials?: SocialItem[];
}

const defaultSocials: SocialItem[] = [
  { label: "Instagram", href: INSTAGRAM_URL, icon: "instagram" },
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: "whatsapp" },
];

const socialIcons = {
  instagram: Instagram,
  whatsapp: MessageCircle,
} as const;

const PANEL_WIDTH = "clamp(260px, 38vw, 420px)";

const StaggeredMenu = ({
  isOpen,
  items,
  onToggle,
  socials = defaultSocials,
}: StaggeredMenuProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLButtonElement[]>([]);
  const preLayersRef = useRef<HTMLDivElement[]>([]);
  const iconRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const killTimeline = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
  }, []);

  const animateOpen = useCallback(() => {
    killTimeline();

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (overlayRef.current) {
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out" },
        0
      );
    }

    preLayersRef.current.forEach((el, i) => {
      if (!el) return;

      tl.fromTo(
        el,
        { x: "100%" },
        { x: "0%", duration: 0.55, ease: "power3.inOut" },
        i * 0.06
      );
    });

    if (panelRef.current) {
      tl.fromTo(
        panelRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.68, ease: "power4.out" },
        0.12
      );
    }

    itemsRef.current.forEach((el, i) => {
      if (!el) return;

      tl.fromTo(
        el,
        { yPercent: 125, rotate: 8, opacity: 0 },
        { yPercent: 0, rotate: 0, opacity: 1, duration: 0.82, ease: "power4.out" },
        0.22 + i * 0.055
      );
    });

    if (iconRef.current) {
      tl.to(iconRef.current, { rotate: 225, duration: 0.42, ease: "power2.out" }, 0);
    }
  }, [killTimeline]);

  const animateClose = useCallback(() => {
    killTimeline();

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (iconRef.current) {
      tl.to(iconRef.current, { rotate: 0, duration: 0.32, ease: "power2.out" }, 0);
    }

    itemsRef.current.forEach((el) => {
      if (!el) return;

      tl.to(
        el,
        { yPercent: 110, rotate: 8, opacity: 0, duration: 0.34, ease: "power3.in" },
        0
      );
    });

    if (panelRef.current) {
      tl.to(panelRef.current, { x: "100%", duration: 0.46, ease: "power3.in" }, 0.08);
    }

    preLayersRef.current.forEach((el) => {
      if (!el) return;

      tl.to(el, { x: "100%", duration: 0.38, ease: "power3.in" }, 0.12);
    });

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        { opacity: 0, duration: 0.22, ease: "power2.in" },
        0.22
      );
    }
  }, [killTimeline]);

  useEffect(() => {
    if (!mounted) return;

    if (isOpen) {
      animateOpen();
    } else {
      animateClose();
    }
  }, [animateClose, animateOpen, isOpen, mounted]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onToggle();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onToggle]);

  const closeMenu = useCallback(() => {
    if (isOpen) {
      onToggle();
    }
  }, [isOpen, onToggle]);

  const handleItemClick = (item: MenuItem) => {
    closeMenu();

    window.setTimeout(() => {
      item.onSelect?.();

      if (!item.href) return;

      if (item.href.startsWith("/")) {
        navigate(item.href);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        return;
      }

      if (item.href.startsWith("#")) {
        if (location.pathname !== "/") {
          navigate(`/${item.href}`);
          return;
        }

        const target = document.querySelector(item.href);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 240);
  };

  return (
    <div className="fixed inset-0 z-[90] pointer-events-none">
      <button
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="fixed right-4 top-4 z-[112] flex cursor-pointer items-center gap-3 rounded-full border border-sky-200/45 bg-white/92 px-4 py-3 text-sky-950 shadow-[0_14px_40px_rgba(1,20,36,0.16)] backdrop-blur-xl transition-[background,box-shadow,transform] duration-500 pointer-events-auto will-change-transform hover:bg-sky-50 md:right-8 md:top-8 md:px-5"
        style={{
          transform: isOpen
            ? "translateX(calc(-1 * clamp(260px, 38vw, 420px) + 84px))"
            : "translateX(0)",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <span className="font-serif text-xs uppercase tracking-widest">
          {isOpen ? "Close" : "Menu"}
        </span>
        <span ref={iconRef} className="inline-block text-lg leading-none">
          +
        </span>
      </button>

      <div
        ref={overlayRef}
        className={`fixed inset-0 bg-slate-950/18 transition-opacity ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ opacity: 0 }}
        onClick={closeMenu}
      />

      {[0, 1].map((i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) preLayersRef.current[i] = el;
          }}
          className="fixed right-0 top-0 h-screen pointer-events-none"
          style={{
            width: PANEL_WIDTH,
            transform: "translateX(100%)",
            backgroundColor: i === 0 ? "hsl(var(--accent))" : "hsl(var(--muted))",
          }}
        />
      ))}

      <div
        ref={panelRef}
        className="fixed right-0 top-0 h-screen pointer-events-auto overflow-hidden bg-white"
        style={{
          width: PANEL_WIDTH,
          transform: "translateX(100%)",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex h-full flex-col justify-between px-8 py-20 md:px-12">
          <nav className="mt-12 flex flex-col gap-2" style={{ counterReset: "menu" }}>
            {items.map((item, index) => (
              <div key={item.label} className="overflow-hidden">
                <button
                  type="button"
                  ref={(el) => {
                    if (el) itemsRef.current[index] = el;
                  }}
                  style={{ counterIncrement: "menu", opacity: 0 }}
                  className="group bg-transparent p-0 text-left cursor-pointer"
                  onClick={() => handleItemClick(item)}
                >
                  <span className="mb-1 block text-[10px] uppercase tracking-widest text-[#93c5fd]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="block text-[2rem] uppercase leading-none text-black md:text-[3.5rem]">
                    {item.label}
                  </span>
                </button>
              </div>
            ))}
          </nav>

          <div className="mt-auto pb-4 pt-8">
            <p className="mb-4 text-[10px] uppercase tracking-widest text-[#93c5fd]">
              Socials
            </p>

            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = socialIcons[social.icon];

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-slate-100 text-black transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaggeredMenu;
