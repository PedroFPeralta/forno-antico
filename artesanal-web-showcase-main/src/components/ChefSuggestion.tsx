import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check } from "lucide-react";
import margherita from "@/assets/pizza-margherita.jpg";

const extras = [
  { id: "buf", name: "Mozzarella di Bufala", price: 2.5 },
  { id: "tru", name: "Trufa preta laminada", price: 4.5 },
  { id: "par", name: "Parmigiano 24 meses", price: 1.8 },
  { id: "rok", name: "Rúcula selvagem", price: 1.2 },
  { id: "ans", name: "Anchovas Cantábrico", price: 2.9 },
  { id: "hon", name: "Mel de chili picante", price: 1.5 },
];

const base = 12.5;

export function ChefSuggestion() {
  const [selected, setSelected] = useState<Set<string>>(new Set(["buf"]));

  const toggle = (id: string) => {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const total =
    base + extras.filter((e) => selected.has(e.id)).reduce((s, e) => s + e.price, 0);

  return (
    <section id="chef" className="relative py-24 md:py-32 px-5 md:px-8 bg-card/30">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-square rounded-3xl overflow-hidden">
            <img
              src={margherita}
              alt="Sugestão do Chef"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -5 }}
            whileInView={{ opacity: 1, y: 0, rotate: -5 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute -bottom-6 -left-6 md:-left-10 bg-accent text-accent-foreground px-5 py-3 rounded-2xl shadow-[var(--shadow-warm)]"
          >
            <div className="text-[10px] tracking-[0.2em] uppercase opacity-70">Recomendado</div>
            <div className="font-display text-xl font-bold">Pelo Chef Marco</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-accent">
            <Sparkles className="h-3.5 w-3.5" /> Sugestão do Chef
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold leading-tight">
            Personalize a sua <em className="text-gradient-warm not-italic">Margherita</em>
          </h2>
          <p className="mt-4 text-foreground/70">
            Comece com a nossa base D.O.P. e adicione os ingredientes premium que mais
            gosta. Cada extra é importado diretamente de Itália.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {extras.map((e) => {
              const on = selected.has(e.id);
              return (
                <button
                  key={e.id}
                  onClick={() => toggle(e.id)}
                  className={`group flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                    on
                      ? "border-accent bg-accent/10"
                      : "border-border bg-card hover:border-accent/50"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all ${
                      on ? "bg-accent border-accent" : "border-border"
                    }`}
                  >
                    {on && <Check className="h-3.5 w-3.5 text-accent-foreground" />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{e.name}</div>
                    <div className="text-xs text-foreground/50">+{e.price.toFixed(2)}€</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between p-5 rounded-2xl bg-background border border-border">
            <div>
              <div className="text-xs uppercase tracking-wider text-foreground/50">
                Total da sua pizza
              </div>
              <div className="font-display text-3xl font-bold text-gradient-warm">
                {total.toFixed(2)}€
              </div>
            </div>
            <button className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:shadow-[var(--shadow-warm)] transition-all">
              Adicionar ao pedido
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
