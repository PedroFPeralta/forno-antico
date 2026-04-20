import { motion } from "framer-motion";
import { Clock, ChevronDown } from "lucide-react";
import heroPizza from "@/assets/hero-pizza.jpg";

function useOpenStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun
  const hour = now.getHours();
  // Open Tue-Sun 19:00 - 23:30
  const isOpenDay = day !== 1;
  const isOpen = isOpenDay && hour >= 19 && hour < 23;
  return { isOpen, nextTime: "19:00" };
}

export function Hero() {
  const { isOpen, nextTime } = useOpenStatus();

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroPizza}
          alt="Pizza artesanal Margherita"
          className="h-full w-full object-cover scale-105"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-noise opacity-40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end md:justify-center px-5 md:px-8 pt-32 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 backdrop-blur-md px-4 py-2 w-fit"
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isOpen ? "bg-secondary animate-ping" : "bg-destructive"
              }`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                isOpen ? "bg-secondary" : "bg-destructive"
              }`}
            />
          </span>
          <Clock className="h-3.5 w-3.5 text-foreground/70" />
          <span className="text-xs font-medium tracking-wide">
            {isOpen ? "Aberto agora" : `Fechado · Abre às ${nextTime}`}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] max-w-4xl"
        >
          A massa lenta.<br />
          O fogo de <em className="text-gradient-warm not-italic">lenha</em>.<br />
          A tradição.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 max-w-xl text-base md:text-lg text-foreground/80 leading-relaxed"
        >
          Pizza napolitana feita à mão, fermentada 48 horas e cozida em forno a lenha
          a 450°C. Uma experiência italiana, no coração de Lisboa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-all hover:shadow-[var(--shadow-warm)] hover:-translate-y-0.5"
          >
            Ver Menu
          </a>
          <a
            href="#reservas"
            className="inline-flex items-center justify-center rounded-full border border-foreground/30 bg-background/30 backdrop-blur-md px-7 py-3.5 text-base font-medium text-foreground hover:bg-background/50 transition-all"
          >
            Reservar mesa
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-foreground/50 z-10"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Desce</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
