import { motion } from "framer-motion";
import { ShieldCheck, MessageSquareOff, DollarSign, CheckCircle } from "lucide-react";

const SlideMetricZeroLoss = () => {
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
          <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-success" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-6"
        >
          <span className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-success to-success/70 bg-clip-text text-transparent">
            0
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xl md:text-2xl font-semibold text-foreground mb-4"
        >
          Zero Clientes Perdidos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8"
        >
          Cada mensagem não respondida é{" "}
          <span className="text-accent font-semibold">dinheiro jogado fora</span>.
          Com a comercIA,{" "}
          <span className="text-success font-semibold">isso não existe</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-success/10 border border-success/20"
        >
          <CheckCircle className="w-5 h-5 text-success" />
          <span className="font-medium text-foreground">Atendimento imediato garantido</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideMetricZeroLoss;
