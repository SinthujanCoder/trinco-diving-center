import { useEffect, useMemo, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion } from "motion/react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import OceanLoadingScreen from "@/components/OceanLoadingScreen";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HERO_POSTER_URL, HERO_VIDEO_URL, activities } from "@/content/siteContent";
import Activities from "@/pages/Activities";
import About from "@/pages/About";
import Book from "@/pages/Book";
import Contact from "@/pages/Contact";
import Gallery from "@/pages/Gallery";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const preloadImage = (src: string) =>
  new Promise<void>((resolve) => {
    if (!src) {
      resolve();
      return;
    }

    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });

const preloadVideo = (src: string) =>
  new Promise<void>((resolve) => {
    if (!src) {
      resolve();
      return;
    }

    const video = document.createElement("video");
    let settled = false;

    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;
    video.onloadedmetadata = done;
    video.onerror = done;
    video.src = src;
    video.load();

    window.setTimeout(done, 2400);
  });

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
};

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/book" element={<Book />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const AppContent = () => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const preloadTargets = useMemo(() => {
    const previewActivities = activities.slice(0, 3);

    return [
      { type: "image" as const, src: HERO_POSTER_URL },
      { type: "video" as const, src: HERO_VIDEO_URL },
      ...previewActivities.flatMap((activity) => [
        { type: "video" as const, src: activity.src },
        { type: "image" as const, src: activity.poster },
      ]),
    ];
  }, []);

  useEffect(() => {
    let mounted = true;
    let finished = false;

    const startAt = performance.now();
    const minimumLoaderMs = 1800;
    const maximumLoaderMs = 6200;

    const simulatedProgress = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 92) return current;
        return current + Math.max(1, (92 - current) * 0.08);
      });
    }, 90);

    const preloads = preloadTargets.map((target) =>
      target.type === "video" ? preloadVideo(target.src) : preloadImage(target.src)
    );

    const finish = () => {
      if (!mounted || finished) return;

      finished = true;
      window.clearInterval(simulatedProgress);
      window.clearTimeout(hardStop);

      setProgress(100);

      window.setTimeout(() => {
        if (!mounted) return;
        setIsLoading(false);
      }, 420);
    };

    Promise.allSettled(preloads).then(() => {
      const elapsed = performance.now() - startAt;
      const waitMs = Math.max(0, minimumLoaderMs - elapsed);
      window.setTimeout(finish, waitMs);
    });

    const hardStop = window.setTimeout(finish, maximumLoaderMs);

    return () => {
      mounted = false;
      window.clearInterval(simulatedProgress);
      window.clearTimeout(hardStop);
    };
  }, [preloadTargets]);

  return (
    <>
      <OceanLoadingScreen isVisible={isLoading} progress={progress} />

      <motion.div
        initial={false}
        animate={{
          opacity: isLoading ? 0 : 1,
          filter: isLoading ? "blur(4px)" : "blur(0px)",
        }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={isLoading ? "pointer-events-none" : ""}
      >
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <AppRoutes />
        </BrowserRouter>
      </motion.div>
    </>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;