import { motion } from "framer-motion";
import { TrendingUp, Users, ArrowRight, Target } from "lucide-react";

const SlideMetricGrowth = () => {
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
          className="inline-flex p-4 rounded-2xl bg-success/10 mb-8"
        >
          <TrendingUp className="w-10 h-10 md:w-12 md:h-12 text-success" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-6"
        >
          <span className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-success to-success/70 bg-clip-text text-transparent">
            +40%
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xl md:text-2xl font-semibold text-foreground mb-4"
        >
          Mais Agendamentos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8"
        >
          Clientes que recebem resposta rápida{" "}
          <span className="text-success font-semibold">agendam mais</span>.
          É matemática simples.
        </motion.p>

        {/* Visual Example */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex items-center justify-center gap-4 p-4 rounded-2xl bg-success/5 border border-success/10 max-w-sm mx-auto"
        >
          <div className="text-center">
            <Users className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
            <p className="text-2xl font-bold text-foreground">100</p>
            <p className="text-xs text-muted-foreground">leads</p>
          </div>
          <ArrowRight className="w-6 h-6 text-success" />
          <div className="text-center">
            <Target className="w-6 h-6 text-success mx-auto mb-1" />
            <p className="text-2xl font-bold text-success">+40</p>
            <p className="text-xs text-muted-foreground">agendamentos extras</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideMetricGrowth;
