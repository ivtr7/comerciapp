import { motion } from "framer-motion";
import { Rocket, Shield, Clock, Headphones, MessageCircle, Sparkles } from "lucide-react";
import logo from "@/assets/logo-comercia.png";

const SlideCTA = () => {
  const whatsappNumber = "5511999999999"; // Replace with actual number
  const whatsappMessage = encodeURIComponent(
    "Olá! Vi a apresentação da comercIA e gostaria de testar grátis por 7 dias."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-success/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex p-4 rounded-2xl bg-primary/10 mb-6"
          >
            <Rocket className="w-10 h-10 md:w-12 md:h-12 text-primary" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4"
          >
            Comece a economizar
            <br />
            <span className="text-success">R$ 3.000/mês</span>{" "}
            <span className="text-gradient-primary">AGORA</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <span className="text-lg text-muted-foreground">A</span>
            <img
              src={logo}
              alt="comercIA"
              className="h-6 md:h-8 object-contain"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(502%) hue-rotate(132deg) brightness(93%) contrast(87%)",
              }}
            />
            <span className="text-lg text-muted-foreground">
              está pronta para você!
            </span>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-8"
          >
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 md:px-10 md:py-5 rounded-2xl bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-bold text-lg md:text-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <MessageCircle className="w-6 h-6" />
              QUERO TESTAR GRÁTIS
              <Sparkles className="w-5 h-5" />
            </motion.a>
          </motion.div>

          {/* Sub-CTA text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-muted-foreground mb-8"
          >
            Teste grátis por 7 dias. Sem cartão. Sem compromisso.
          </motion.p>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {[
              { icon: Clock, label: "Instalação em 24h" },
              { icon: Headphones, label: "Suporte humano" },
              { icon: Shield, label: "Cancele quando quiser" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20"
              >
                <item.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Guarantee */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-success/10 border border-success/20"
          >
            <Shield className="w-6 h-6 text-success" />
            <span className="text-foreground font-medium">
              Garantia de 30 dias ou seu dinheiro de volta
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SlideCTA;
