import { motion } from "framer-motion";
import { Bot, MessageSquare, Calendar, Zap, UserMinus } from "lucide-react";

const SlideIntro = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 md:p-12"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-primary/10">
            <Bot className="w-8 h-8 text-primary" />
          </div>
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            A Solução
          </span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-8 leading-tight"
        >
          O que é um{" "}
          <span className="text-gradient-primary">Agente de IA</span>?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6"
        >
          Um Agente de IA é um{" "}
          <span className="text-foreground font-semibold">
            funcionário digital
          </span>{" "}
          que trabalha{" "}
          <span className="text-primary font-semibold">24 horas</span>, nunca
          falta, nunca reclama e custa uma{" "}
          <span className="text-success font-semibold">
            fração do salário
          </span>{" "}
          de um atendente humano.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
        >
          Ele conversa pelo WhatsApp, entende pedidos, responde dúvidas e
          realiza agendamentos{" "}
          <span className="text-foreground font-medium">automaticamente</span>,
          integrado à sua agenda.
        </motion.p>

        {/* Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-accent/10 border border-accent/20 mb-8"
        >
          <UserMinus className="w-6 h-6 text-accent" />
          <span className="text-lg font-semibold text-foreground">
            Substitui 1 funcionário inteiro
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-wrap gap-4"
        >
          {[
            { icon: MessageSquare, label: "Conversa Natural" },
            { icon: Calendar, label: "Agendamento Auto" },
            { icon: Zap, label: "Respostas Instantâneas" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary"
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideIntro;
