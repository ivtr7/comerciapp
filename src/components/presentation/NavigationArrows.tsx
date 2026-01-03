import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface NavigationArrowsProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

const NavigationArrows = ({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}: NavigationArrowsProps) => {
  return (
    <>
      {/* Previous Arrow */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: canGoPrevious ? 1 : 0.3, x: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={`
          fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-50
          p-3 md:p-4 rounded-full glass-strong
          transition-all duration-300
          ${
            canGoPrevious
              ? "hover:scale-110 hover:shadow-glow cursor-pointer"
              : "cursor-not-allowed"
          }
        `}
        aria-label="Slide anterior"
      >
        <ChevronLeft
          className={`w-6 h-6 md:w-8 md:h-8 ${
            canGoPrevious ? "text-primary" : "text-muted-foreground"
          }`}
        />
      </motion.button>

      {/* Next Arrow */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: canGoNext ? 1 : 0.3, x: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onNext}
        disabled={!canGoNext}
        className={`
          fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50
          p-3 md:p-4 rounded-full glass-strong
          transition-all duration-300
          ${
            canGoNext
              ? "hover:scale-110 hover:shadow-glow cursor-pointer"
              : "cursor-not-allowed"
          }
        `}
        aria-label="Próximo slide"
      >
        <ChevronRight
          className={`w-6 h-6 md:w-8 md:h-8 ${
            canGoNext ? "text-primary" : "text-muted-foreground"
          }`}
        />
      </motion.button>
    </>
  );
};

export default NavigationArrows;
