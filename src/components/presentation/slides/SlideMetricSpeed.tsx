import { motion } from "framer-motion";
import { Zap, Clock, MessageSquare, CheckCircle } from "lucide-react";

const SlideMetricSpeed = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 md:p-12 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex p-4 rounded-2xl bg-primary/10 mb-8"
        >
          <Zap className="w-10 h-10 md:w-12 md:h-12 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-6"
        >
          <span className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {"< 3s"}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xl md:text-2xl font-semibold text-foreground mb-4"
        >
          Resposta em Segundos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8"
        >
          Enquanto seu concorrente demora{" "}
          <span className="text-accent font-semibold">4 horas</span> para responder,
          a comercIA já{" "}
          <span className="text-primary font-semibold">agendou e confirmou</span>.
        </motion.p>

        {/* Visual comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-2 gap-4 max-w-md mx-auto"
        >
          <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20">
            <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-2xl font-bold text-accent">4h</p>
            <p className="text-xs text-muted-foreground">Atendimento tradicional</p>
          </div>
          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
            <Zap className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-primary">3s</p>
            <p className="text-xs text-muted-foreground">comercIA</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideMetricSpeed;
