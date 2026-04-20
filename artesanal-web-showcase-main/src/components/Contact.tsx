import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Navigation, Clock, ChevronDown } from "lucide-react";

type DaySchedule = {
  label: string;
  short: string;
  hours: string | null; // null = Encerrado
};

// Configuração: Segunda encerrada, restantes 19:00 — 23:30
const SCHEDULE: DaySchedule[] = [
  { label: "Segunda-feira", short: "Seg", hours: null },
  { label: "Terça-feira", short: "Ter", hours: "19:00 – 23:30" },
  { label: "Quarta-feira", short: "Qua", hours: "19:00 – 23:30" },
  { label: "Quinta-feira", short: "Qui", hours: "19:00 – 23:30" },
  { label: "Sexta-feira", short: "Sex", hours: "19:00 – 00:30" },
  { label: "Sábado", short: "Sáb", hours: "19:00 – 00:30" },
  { label: "Domingo", short: "Dom", hours: "19:00 – 23:30" },
];

// JS getDay(): 0 = Domingo … 6 = Sábado. Reordenamos para começar à Segunda.
const todayIndex = (new Date().getDay() + 6) % 7;

export function Contact() {
  const phone = "+351912345678";
  const address = "Rua das Flores 42, 1200-194 Lisboa";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const today = SCHEDULE[todayIndex];
  const todaySummary = today.hours
    ? `Aberto Hoje: ${today.hours}`
    : `Encerrado Hoje (${today.label})`;

  return (
    <section id="contactos" className="relative py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">Visite-nos</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold leading-tight">
            No coração de <em className="text-gradient-warm not-italic">Lisboa</em>
          </h2>
          <p className="mt-4 text-foreground/70 max-w-md">
            A poucos passos do Chiado, uma pequena trattoria onde o tempo abranda.
          </p>

          <div className="mt-10 space-y-5">
            <Info icon={<MapPin />} label="Morada" value={address} />
            <Info icon={<Phone />} label="Telefone" value="+351 912 345 678" />

            {/* Horário — accordion colapsável */}
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Clock />
              </div>
              <div className="flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => setScheduleOpen((v) => !v)}
                  aria-expanded={scheduleOpen}
                  aria-controls="schedule-panel"
                  className="group flex w-full items-center justify-between gap-3 text-left"
                >
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-foreground/50">
                      Horário
                    </div>
                    <div className="mt-0.5 text-foreground truncate">
                      {todaySummary}
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${
                      scheduleOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {scheduleOpen && (
                    <motion.div
                      id="schedule-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-3 divide-y divide-border/60 rounded-xl border border-border/60 bg-card/40 backdrop-blur-sm">
                        {SCHEDULE.map((d, i) => {
                          const isToday = i === todayIndex;
                          const isClosed = d.hours === null;
                          return (
                            <li
                              key={d.short}
                              className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                                isToday ? "bg-accent/5" : ""
                              }`}
                            >
                              <span
                                className={`flex items-center gap-2 ${
                                  isToday ? "text-accent font-medium" : "text-foreground/80"
                                }`}
                              >
                                {d.label}
                                {isToday && (
                                  <span className="text-[10px] uppercase tracking-wider text-accent/80">
                                    · Hoje
                                  </span>
                                )}
                              </span>
                              <span
                                className={`tabular-nums ${
                                  isClosed
                                    ? "text-destructive/80 italic"
                                    : isToday
                                      ? "text-foreground"
                                      : "text-foreground/70"
                                }`}
                              >
                                {isClosed ? "Encerrado" : d.hours}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 font-medium hover:shadow-[var(--shadow-warm)] transition-all"
            >
              <Phone className="h-4 w-4" /> Ligar agora
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 font-medium hover:border-accent transition-all"
            >
              <Navigation className="h-4 w-4" /> Como chegar
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-card)]"
        >
          {/* Map placeholder — stylized */}
          <div className="absolute inset-0 bg-card">
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="var(--muted)" />
              <rect width="400" height="400" fill="url(#grid)" />
              {/* roads */}
              <path d="M0 180 L400 220" stroke="var(--border)" strokeWidth="14" />
              <path d="M180 0 L240 400" stroke="var(--border)" strokeWidth="10" />
              <path d="M50 50 L350 80" stroke="var(--border)" strokeWidth="6" opacity="0.6" />
              <path d="M80 350 L380 320" stroke="var(--border)" strokeWidth="6" opacity="0.6" />
              {/* parks */}
              <circle cx="90" cy="290" r="50" fill="var(--basil)" opacity="0.18" />
              <circle cx="320" cy="120" r="38" fill="var(--basil)" opacity="0.18" />
            </svg>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/40 rounded-full blur-2xl scale-150" />
              <div className="relative bg-primary text-primary-foreground rounded-full p-4 shadow-[var(--shadow-warm)]">
                <MapPin className="h-7 w-7" />
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap bg-background border border-border rounded-full px-4 py-1.5 text-xs font-medium">
                Forno Antico
              </div>
            </motion.div>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-4 right-4 bg-background/90 backdrop-blur border border-border rounded-full px-4 py-2 text-xs font-medium hover:border-accent transition"
          >
            Abrir no Google Maps →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Info({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-foreground/50">{label}</div>
        <div className="mt-0.5 text-foreground">{value}</div>
      </div>
    </div>
  );
}
