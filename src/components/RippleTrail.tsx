import { useEffect, useRef, useCallback } from "react";

const POOL_SIZE = 80;

interface Ripple {
  active: boolean;
  x: number;
  y: number;
  age: number;
}

const RippleTrail = () => {
  const poolRef = useRef<HTMLDivElement[]>([]);
  const ripplesRef = useRef<Ripple[]>(
    Array.from({ length: POOL_SIZE }, () => ({ active: false, x: 0, y: 0, age: 0 }))
  );
  const indexRef = useRef(0);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const animate = useCallback(() => {
    const ripples = ripplesRef.current;
    const pool = poolRef.current;
    for (let i = 0; i < POOL_SIZE; i++) {
      const r = ripples[i];
      const el = pool[i];
      if (!r.active || !el) continue;
      r.age += 0.012;
      if (r.age >= 1) {
        r.active = false;
        el.style.opacity = "0";
        continue;
      }
      const size = 20 + r.age * 280;
      const opacity = 1 - Math.pow(r.age, 1.2);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${r.x - size / 2}px`;
      el.style.top = `${r.y - size / 2}px`;
      el.style.opacity = String(opacity);
    }
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    const handleMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      if (Math.sqrt(dx * dx + dy * dy) < 25) return;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      const idx = indexRef.current % POOL_SIZE;
      indexRef.current++;
      const r = ripplesRef.current[idx];
      r.active = true;
      r.x = e.clientX;
      r.y = e.clientY;
      r.age = 0;
    };
    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  return (
    <div className="fixed inset-0 z-30 pointer-events-none">
      <svg className="hidden">
        <filter id="liquid-trail">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {Array.from({ length: POOL_SIZE }, (_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) poolRef.current[i] = el; }}
          className="absolute rounded-full"
          style={{
            opacity: 0,
            backdropFilter: "url(#liquid-trail) blur(1px)",
            boxShadow: "inset 0 0 30px rgba(255,255,255,0.1), 0 0 15px rgba(147,197,253,0.15)",
            willChange: "transform, opacity, width, height, left, top",
          }}
        />
      ))}
    </div>
  );
};

export default RippleTrail;
