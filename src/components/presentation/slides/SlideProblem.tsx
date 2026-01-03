import { motion } from "framer-motion";
import { AlertTriangle, Clock, MessageSquareOff, DollarSign, UserX, PhoneOff } from "lucide-react";

const problems = [
  {
    icon: Clock,
    text: "Clientes ligando fora do horário comercial",
  },
  {
    icon: MessageSquareOff,
    text: "Mensagens no WhatsApp sem resposta",
  },
  {
    icon: UserX,
    text: "Funcionário sobrecarregado com atendimento",
  },
  {
    icon: PhoneOff,
    text: "Agendamentos perdidos por demora",
  },
  {
    icon: DollarSign,
    text: "R$ 2.500+/mês só para atender telefone",
  },
];

const SlideProblem = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 md:p-12"
      >
        <div className="flex items-center gap-3 mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="p-3 rounded-2xl bg-accent/10"
          >
            <AlertTriangle className="w-8 h-8 text-accent" />
          </motion.div>
          <span className="text-sm font-medium text-accent uppercase tracking-wider">
            O Problema
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-foreground mb-10"
        >
          Você reconhece{" "}
          <span className="text-gradient-primary">esses problemas</span>?
        </motion.h2>

        <div className="space-y-4 mb-10">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-accent/5 border border-accent/10"
            >
              <div className="p-2 rounded-xl bg-accent/10">
                <problem.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="text-lg text-foreground font-medium">
                {problem.text}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xl md:text-2xl text-muted-foreground">
            E se existisse uma solução que resolve{" "}
            <span className="text-primary font-bold">TUDO</span> isso?
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideProblem;
