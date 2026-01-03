import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SlideContainerProps {
  children: ReactNode;
  direction: "left" | "right" | "none";
}

const SlideContainer = ({ children, direction }: SlideContainerProps) => {
  const variants = {
    enter: (direction: string) => ({
      x: direction === "right" ? 100 : direction === "left" ? -100 : 0,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: string) => ({
      x: direction === "right" ? -100 : direction === "left" ? 100 : 0,
      opacity: 0,
    }),
  };

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
};

export default SlideContainer;
