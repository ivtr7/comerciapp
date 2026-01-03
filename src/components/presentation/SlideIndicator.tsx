import { motion } from "framer-motion";

interface SlideIndicatorProps {
  totalSlides: number;
  currentSlide: number;
  onSlideClick: (index: number) => void;
}

const SlideIndicator = ({
  totalSlides,
  currentSlide,
  onSlideClick,
}: SlideIndicatorProps) => {
  return (
    <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => onSlideClick(index)}
            className={`
              relative w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300
              ${
                index === currentSlide
                  ? "bg-primary scale-125"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }
            `}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Ir para slide ${index + 1}`}
          >
            {index === currentSlide && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default SlideIndicator;
