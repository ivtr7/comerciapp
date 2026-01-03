import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NavigationArrows from "./NavigationArrows";
import SlideIndicator from "./SlideIndicator";
import SlideOpening from "./slides/SlideOpening";
import SlideProblem from "./slides/SlideProblem";
import SlideIntro from "./slides/SlideIntro";
import SlideMetric24h from "./slides/SlideMetric24h";
import SlideMetricSpeed from "./slides/SlideMetricSpeed";
import SlideMetricZeroLoss from "./slides/SlideMetricZeroLoss";
import SlideMetricGrowth from "./slides/SlideMetricGrowth";
import SlideEconomy from "./slides/SlideEconomy";
import SlideMetricOrganization from "./slides/SlideMetricOrganization";
import SlideSocialProof from "./slides/SlideSocialProof";
import SlideCTA from "./slides/SlideCTA";

// New persuasive flow order:
// 0. Opening - Emotional hook
// 1. Problem - Pain identification
// 2. Intro - What is AI Agent (solution)
// 3. 24h - Availability
// 4. Speed - Response time
// 5. Zero Losses - Security
// 6. Growth - +40% results
// 7. Economy - Visual comparison (high impact)
// 8. Organization - Automatic organization
// 9. Social Proof - Credibility
// 10. CTA - Action with urgency and guarantees

const slides = [
  { id: 0, component: SlideOpening },
  { id: 1, component: SlideProblem },
  { id: 2, component: SlideIntro },
  { id: 3, component: SlideMetric24h },
  { id: 4, component: SlideMetricSpeed },
  { id: 5, component: SlideMetricZeroLoss },
  { id: 6, component: SlideMetricGrowth },
  { id: 7, component: SlideEconomy },
  { id: 8, component: SlideMetricOrganization },
  { id: 9, component: SlideSocialProof },
  { id: 10, component: SlideCTA },
];

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | "none">("none");

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentSlide) return;
      setDirection(index > currentSlide ? "right" : "left");
      setCurrentSlide(index);
    },
    [currentSlide]
  );

  const goNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection("right");
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  const goPrevious = useCallback(() => {
    if (currentSlide > 0) {
      setDirection("left");
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious]);

  // Touch/swipe navigation
  useEffect(() => {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goNext();
        } else {
          goPrevious();
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goNext, goPrevious]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="min-h-screen w-full bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient orbs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-48 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-[450px] h-[450px] bg-primary/6 rounded-full blur-3xl" />
        
        {/* Accent touches */}
        <div className="absolute top-1/2 -left-24 w-48 h-48 bg-accent/5 rounded-full blur-2xl" />
        <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-primary/12 rounded-full blur-2xl" />
        
        {/* Subtle geometric elements */}
        <div className="absolute top-20 right-1/4 w-24 h-24 border-2 border-primary/10 rounded-full" />
        <div className="absolute bottom-32 left-1/5 w-16 h-16 border-2 border-primary/8 rounded-lg rotate-45" />
        <div className="absolute top-1/3 left-16 w-3 h-3 bg-primary/20 rounded-full" />
        <div className="absolute top-2/3 right-20 w-2 h-2 bg-primary/25 rounded-full" />
        <div className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-primary/15 rounded-full" />
        
        {/* Floating dots pattern */}
        <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-primary/30 rounded-full animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-primary/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-1.5 h-1.5 bg-accent/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center py-20 px-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentSlide}
            initial={{
              opacity: 0,
              x: direction === "right" ? 100 : direction === "left" ? -100 : 0,
            }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: direction === "right" ? -100 : direction === "left" ? 100 : 0,
            }}
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <NavigationArrows
        onPrevious={goPrevious}
        onNext={goNext}
        canGoPrevious={currentSlide > 0}
        canGoNext={currentSlide < slides.length - 1}
      />

      {/* Slide indicators */}
      <SlideIndicator
        totalSlides={slides.length}
        currentSlide={currentSlide}
        onSlideClick={goToSlide}
      />
    </div>
  );
};

export default Presentation;
