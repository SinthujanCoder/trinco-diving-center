import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

interface StaggeredMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  onFleetOpen: () => void;
}

const MENU_ITEMS = ["Home", "Our Fleet", "Membership", "Regattas & Events", "Academy", "Contact"];
const SOCIAL_ITEMS = ["Instagram", "Facebook", "Twitter"];

const StaggeredMenu = ({ isOpen, onToggle, onFleetOpen }: StaggeredMenuProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const preLayersRef = useRef<HTMLDivElement[]>([]);
  const labelRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const animateOpen = useCallback(() => {
    const tl = gsap.timeline();
    // Pre-layers slide in
    preLayersRef.current.forEach((el, i) => {
      if (el) {
        tl.fromTo(el, { x: "100%" }, { x: "0%", duration: 0.6, ease: "power3.inOut" }, i * 0.08);
      }
    });
    // Main panel
    if (panelRef.current) {
      tl.fromTo(panelRef.current, { x: "100%" }, { x: "0%", duration: 0.7, ease: "power4.out" }, 0.15);
    }
    // Menu items stagger
    itemsRef.current.forEach((el, i) => {
      if (el) {
        tl.fromTo(
          el,
          { yPercent: 140, rotate: 10 },
          { yPercent: 0, rotate: 0, duration: 1, ease: "power4.out" },
          0.3 + i * 0.06
        );
      }
    });
    // Icon rotate
    if (iconRef.current) {
      tl.to(iconRef.current, { rotate: 225, duration: 0.5, ease: "power2.out" }, 0);
    }
  }, []);

  const animateClose = useCallback(() => {
    const tl = gsap.timeline();
    if (iconRef.current) {
      tl.to(iconRef.current, { rotate: 0, duration: 0.4, ease: "power2.out" }, 0);
    }
    itemsRef.current.forEach((el) => {
      if (el) tl.to(el, { yPercent: 140, rotate: 10, duration: 0.5, ease: "power3.in" }, 0);
    });
    if (panelRef.current) {
      tl.to(panelRef.current, { x: "100%", duration: 0.6, ease: "power3.in" }, 0.1);
    }
    preLayersRef.current.forEach((el) => {
      if (el) tl.to(el, { x: "100%", duration: 0.5, ease: "power3.in" }, 0.15);
    });
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (isOpen) animateOpen();
    else animateClose();
  }, [isOpen, mounted, animateOpen, animateClose]);

  const handleItemClick = (item: string) => {
    if (item === "Our Fleet") {
      onToggle();
      setTimeout(onFleetOpen, 300);
    } else {
      onToggle();
    }
  };

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute top-6 right-6 md:top-8 md:right-8 z-50 pointer-events-auto flex items-center gap-3 px-5 py-3 backdrop-blur-[120px] bg-foreground/5 rounded-sm cursor-pointer transition-transform duration-700"
        style={{
          transform: isOpen ? `translateX(calc(-1 * clamp(260px, 38vw, 420px) + 80px))` : "translateX(0)",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <span ref={labelRef} className="text-xs tracking-widest uppercase text-foreground font-serif">
          {isOpen ? "Close" : "Menu"}
        </span>
        <span ref={iconRef} className="text-foreground text-lg leading-none inline-block">+</span>
      </button>

      {/* Pre-layers */}
      {[0, 1].map((i) => (
        <div
          key={i}
          ref={(el) => { if (el) preLayersRef.current[i] = el; }}
          className="fixed top-0 right-0 h-full pointer-events-none"
          style={{
            width: "clamp(260px, 38vw, 420px)",
            backgroundColor: i === 0 ? "hsl(var(--accent))" : "hsl(var(--muted))",
            transform: "translateX(100%)",
          }}
        />
      ))}

      {/* Main panel */}
      <div
        ref={panelRef}
        className="fixed top-0 right-0 h-full pointer-events-auto overflow-y-auto"
        style={{
          width: "clamp(260px, 38vw, 420px)",
          transform: "translateX(100%)",
          backgroundColor: "white",
        }}
      >
        <div className="flex flex-col justify-between h-full px-8 md:px-12 py-20">
          {/* Menu items */}
          <nav className="flex flex-col gap-2 mt-12" style={{ counterReset: "menu" }}>
            {MENU_ITEMS.map((item, i) => (
              <div key={item} className="overflow-hidden">
                <div
                  ref={(el) => { if (el) itemsRef.current[i] = el; }}
                  style={{ counterIncrement: "menu" }}
                  className="group cursor-pointer"
                  onClick={() => handleItemClick(item)}
                >
                  <span
                    className="text-[10px] tracking-widest uppercase block mb-1"
                    style={{ color: "#93c5fd" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[2rem] md:text-[3.5rem] uppercase leading-none block"
                    style={{ color: "black" }}
                  >
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </nav>

          {/* Socials */}
          <div className="mt-auto pt-8 pb-4">
            <p className="text-[10px] tracking-widest uppercase mb-4" style={{ color: "#93c5fd" }}>
              Socials
            </p>
            <div className="flex gap-6">
              {SOCIAL_ITEMS.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs tracking-widest uppercase transition-opacity hover:opacity-50"
                  style={{ color: "black" }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaggeredMenu;
