import { motion } from "framer-motion";
import { PiggyBank, X, Check, TrendingDown } from "lucide-react";
import logo from "@/assets/logo-comercia.png";

const SlideEconomy = () => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-6 md:p-10"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="p-3 rounded-2xl bg-accent/10"
          >
            <PiggyBank className="w-8 h-8 text-accent" />
          </motion.div>
          <span className="text-sm font-medium text-accent uppercase tracking-wider">
            Economia Real
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-2xl md:text-4xl font-bold text-foreground mb-8 text-center"
        >
          Quanto você{" "}
          <span className="text-gradient-primary">economiza</span>?
        </motion.h2>

        {/* Comparison Table */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-8">
          {/* Human Employee */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="rounded-2xl border-2 border-accent/30 bg-accent/5 p-5 md:p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-xl bg-accent/20">
                <X className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-foreground">
                Funcionário Humano
              </h3>
            </div>

            <div className="space-y-3">
              {[
                { label: "Salário base", value: "R$ 2.500" },
                { label: "Encargos", value: "+ R$ 600" },
                { label: "Benefícios", value: "+ R$ 400" },
                { label: "Disponibilidade", value: "8h/dia" },
                { label: "Férias e folgas", value: "Sim" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                  className="flex justify-between items-center py-2 border-b border-accent/10 last:border-0"
                >
                  <span className="text-muted-foreground text-sm md:text-base">{item.label}</span>
                  <span className="font-semibold text-foreground text-sm md:text-base">{item.value}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="mt-5 p-3 md:p-4 rounded-xl bg-accent/20 text-center"
            >
              <span className="text-xs md:text-sm text-muted-foreground">Total mensal</span>
              <p className="text-2xl md:text-3xl font-bold text-accent">R$ 3.500+</p>
            </motion.div>
          </motion.div>

          {/* comercIA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-5 md:p-6 relative overflow-hidden"
          >
            {/* Recommended Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-0 -right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-xl"
            >
              RECOMENDADO
            </motion.div>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-xl bg-primary/20">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={logo}
                  alt="comercIA"
                  className="h-5 md:h-6 object-contain"
                  style={{
                    filter:
                      "brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(502%) hue-rotate(132deg) brightness(93%) contrast(87%)",
                  }}
                />
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "Investimento", value: "R$ 297", highlight: true },
                { label: "Encargos", value: "R$ 0" },
                { label: "Benefícios", value: "R$ 0" },
                { label: "Disponibilidade", value: "24h/dia", highlight: true },
                { label: "Férias e folgas", value: "Nunca para" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                  className="flex justify-between items-center py-2 border-b border-primary/10 last:border-0"
                >
                  <span className="text-muted-foreground text-sm md:text-base">{item.label}</span>
                  <span
                    className={`font-semibold text-sm md:text-base ${
                      item.highlight ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="mt-5 p-3 md:p-4 rounded-xl bg-primary/20 text-center"
            >
              <span className="text-xs md:text-sm text-muted-foreground">Total mensal</span>
              <p className="text-2xl md:text-3xl font-bold text-primary">R$ 297</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Big Savings Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="relative p-5 md:p-8 rounded-2xl bg-gradient-to-r from-success/10 via-success/5 to-primary/10 border border-success/20 text-center overflow-hidden"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-success/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <TrendingDown className="w-6 h-6 text-success" />
              <span className="text-base md:text-lg font-medium text-muted-foreground">
                Economia anual de
              </span>
            </div>

            <motion.p
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
              className="text-4xl md:text-6xl font-bold text-success mb-3"
            >
              R$ 38.400
            </motion.p>

            <p className="text-sm md:text-base text-muted-foreground">
              Isso paga{" "}
              <span className="text-foreground font-medium">férias</span>,{" "}
              <span className="text-foreground font-medium">equipamentos</span>{" "}
              ou{" "}
              <span className="text-foreground font-medium">marketing</span>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideEconomy;
