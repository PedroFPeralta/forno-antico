import { motion } from "framer-motion";
import { Star, Instagram } from "lucide-react";
import margherita from "@/assets/pizza-margherita.jpg";
import diavola from "@/assets/pizza-diavola.jpg";
import formaggi from "@/assets/pizza-formaggi.jpg";
import prosciutto from "@/assets/pizza-prosciutto.jpg";
import bruschetta from "@/assets/bruschetta.jpg";
import interior from "@/assets/interior.jpg";

const reviews = [
  {
    name: "Mariana C.",
    role: "Lisboa",
    text: "A melhor pizza napolitana que já comi fora de Itália. A massa é leve, perfumada, e o forno a lenha faz toda a diferença.",
    rating: 5,
  },
  {
    name: "Pedro M.",
    role: "Porto",
    text: "Ambiente acolhedor, atendimento impecável. A Diavola é viciante. Já é o nosso restaurante favorito de sexta à noite.",
    rating: 5,
  },
  {
    name: "Sofia R.",
    role: "Cascais",
    text: "Vale cada cêntimo. Ingredientes de qualidade superior e um chef que claramente ama o que faz. Voltarei sempre.",
    rating: 5,
  },
];

const insta = [margherita, interior, diavola, prosciutto, formaggi, bruschetta];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 px-5 md:px-8 bg-card/30">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">Recensioni</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold">
            Quem nos visita, <em className="text-gradient-warm not-italic">volta</em>
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="rounded-2xl bg-card border border-border p-6 md:p-7 hover:border-accent/40 transition-all"
            >
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-foreground/85 leading-relaxed italic">"{r.text}"</p>
              <div className="mt-6 pt-5 border-t border-border">
                <div className="font-display font-semibold">{r.name}</div>
                <div className="text-xs text-foreground/50">{r.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 md:mt-28"
        >
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-accent">Instagram</span>
              <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold">
                @forno.antico
              </h3>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium hover:border-accent transition"
            >
              <Instagram className="h-4 w-4" /> Seguir
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
            {insta.map((src, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.03 }}
                className="relative aspect-square overflow-hidden rounded-xl group"
              >
                <img
                  src={src}
                  alt={`Instagram ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-center justify-center">
                  <Instagram className="h-6 w-6 text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
