import { motion } from "framer-motion";
import { ChevronDown, Clock } from "lucide-react";
import logo from "@/assets/logo-comercia.png";

const SlideOpening = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <img
              src={logo}
              alt="comercIA"
              className="h-14 md:h-20 mx-auto object-contain"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(502%) hue-rotate(132deg) brightness(93%) contrast(87%)",
              }}
            />
          </motion.div>

          {/* Hook Question */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">23:47</span>
            </div>

            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              Seu cliente quer agendar{" "}
              <span className="text-accent">às 23h</span>.
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-muted-foreground">
              Você vai responder ou{" "}
              <span className="text-gradient-primary">deixar ele ir pro concorrente</span>?
            </p>
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Descubra como nunca mais perder um cliente por demora
          </motion.p>

          {/* Continue indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-sm text-muted-foreground">
              Deslize para descobrir
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6 text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SlideOpening;
