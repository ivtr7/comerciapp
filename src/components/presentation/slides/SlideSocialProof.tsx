import { motion } from "framer-motion";
import { Quote, Star, Users, Calendar, ThumbsUp } from "lucide-react";

const testimonials = [
  {
    quote: "Reduzi minha secretária de tempo integral para meio período",
    author: "Clínica Odontológica",
    location: "São Paulo, SP",
  },
  {
    quote: "Nunca mais perdi cliente por demora no WhatsApp",
    author: "Consultório Médico",
    location: "Rio de Janeiro, RJ",
  },
  {
    quote: "ROI em menos de 30 dias. Impressionante!",
    author: "Clínica de Estética",
    location: "Belo Horizonte, MG",
  },
];

const stats = [
  { icon: Calendar, value: "+500", label: "agendamentos/mês" },
  { icon: ThumbsUp, value: "98%", label: "satisfação" },
  { icon: Users, value: "+50", label: "negócios atendidos" },
];

const SlideSocialProof = () => {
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
            className="p-3 rounded-2xl bg-primary/10"
          >
            <Star className="w-8 h-8 text-primary" />
          </motion.div>
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Prova Social
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-2xl md:text-4xl font-bold text-foreground mb-8 text-center"
        >
          Quem já usa,{" "}
          <span className="text-gradient-primary">recomenda</span>
        </motion.h2>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.15, duration: 0.5 }}
              className="p-5 rounded-2xl bg-primary/5 border border-primary/10 relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-warning fill-warning"
                  />
                ))}
              </div>

              <p className="text-foreground font-medium mb-4 text-sm md:text-base leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-primary/10 pt-3">
                <p className="text-sm font-semibold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="grid grid-cols-3 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + index * 0.1 }}
              className="text-center p-4 rounded-2xl bg-gradient-to-b from-primary/10 to-transparent"
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-2xl md:text-3xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SlideSocialProof;
