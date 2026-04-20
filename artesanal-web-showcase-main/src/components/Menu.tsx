import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Flame, Plus, ShoppingBag, X, Minus } from "lucide-react";
import margherita from "@/assets/pizza-margherita.jpg";
import diavola from "@/assets/pizza-diavola.jpg";
import formaggi from "@/assets/pizza-formaggi.jpg";
import prosciutto from "@/assets/pizza-prosciutto.jpg";
import bruschetta from "@/assets/bruschetta.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import wine from "@/assets/wine.jpg";

type Tag = "vegetariano" | "picante";
type Item = {
  id: string;
  name: string;
  desc: string;
  price: number;
  img: string;
  tags?: Tag[];
};

const items: Record<string, Item[]> = {
  Pizzas: [
    {
      id: "marg",
      name: "Margherita D.O.P.",
      desc: "Tomate San Marzano, mozzarella di bufala, manjericão fresco, azeite extra virgem.",
      price: 12.5,
      img: margherita,
      tags: ["vegetariano"],
    },
    {
      id: "diav",
      name: "Diavola",
      desc: "Tomate, mozzarella fior di latte, salame picante calabrês, mel de chili.",
      price: 14.9,
      img: diavola,
      tags: ["picante"],
    },
    {
      id: "form",
      name: "Quattro Formaggi",
      desc: "Mozzarella, gorgonzola, parmigiano reggiano 24 meses, taleggio.",
      price: 15.5,
      img: formaggi,
      tags: ["vegetariano"],
    },
    {
      id: "pros",
      name: "Prosciutto e Rúcula",
      desc: "Mozzarella, prosciutto di Parma 18 meses, rúcula selvagem, lascas de parmesão.",
      price: 16.9,
      img: prosciutto,
    },
  ],
  Entradas: [
    {
      id: "brus",
      name: "Bruschetta al Pomodoro",
      desc: "Pão rústico tostado, tomate, alho, manjericão e azeite.",
      price: 7.5,
      img: bruschetta,
      tags: ["vegetariano"],
    },
  ],
  Bebidas: [
    {
      id: "wine",
      name: "Chianti Classico",
      desc: "Vinho tinto italiano, taça 150ml. Notas de cereja e especiarias.",
      price: 6.5,
      img: wine,
    },
  ],
  Sobremesas: [
    {
      id: "tira",
      name: "Tiramisù della Casa",
      desc: "Receita tradicional com mascarpone, café espresso e cacau amargo.",
      price: 6.9,
      img: tiramisu,
      tags: ["vegetariano"],
    },
  ],
};

const categories = Object.keys(items);

export function Menu() {
  const [active, setActive] = useState(categories[0]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const remove = (id: string) =>
    setCart((c) => {
      const n = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });

  const allItems = Object.values(items).flat();
  const cartItems = allItems.filter((i) => cart[i.id]);
  const total = cartItems.reduce((s, i) => s + i.price * cart[i.id], 0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <section id="menu" className="relative py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">Il Menu</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold">
            Sabores da nossa <em className="text-gradient-warm not-italic">terra</em>
          </h2>
          <p className="mt-4 text-foreground/70">
            Ingredientes importados semanalmente de Itália. Menu sazonal.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mt-10 md:mt-14 flex justify-center">
          <div className="flex gap-1 p-1.5 rounded-full bg-card border border-border overflow-x-auto max-w-full no-scrollbar">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 md:px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  active === c
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-warm)]"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
          >
            {items[active].map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group flex gap-4 rounded-2xl bg-card border border-border p-3 md:p-4 hover:border-accent/50 hover:shadow-[var(--shadow-card)] transition-all"
              >
                <div className="relative h-28 w-28 md:h-32 md:w-32 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg md:text-xl font-semibold leading-tight">
                      {item.name}
                    </h3>
                    <span className="font-display text-lg md:text-xl text-accent shrink-0">
                      {item.price.toFixed(2)}€
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-foreground/65 line-clamp-2">{item.desc}</p>
                  <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                    <div className="flex gap-1.5">
                      {item.tags?.includes("vegetariano") && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary/15 text-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider">
                          <Leaf className="h-3 w-3" /> Veg
                        </span>
                      )}
                      {item.tags?.includes("picante") && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 text-primary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider">
                          <Flame className="h-3 w-3" /> Picante
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => add(item.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground px-3 py-1.5 text-xs font-medium transition-all"
                    >
                      <Plus className="h-3.5 w-3.5" /> Adicionar
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating cart */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-5 py-3.5 font-medium shadow-[var(--shadow-warm)] hover:scale-105 transition-transform"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>{count} · {total.toFixed(2)}€</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card border-l border-border flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h3 className="font-display text-2xl font-semibold">A sua encomenda</h3>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-full hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cartItems.map((i) => (
                  <div key={i.id} className="flex gap-3 items-center">
                    <img src={i.img} alt={i.name} className="h-16 w-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{i.name}</p>
                      <p className="text-sm text-accent">{i.price.toFixed(2)}€</p>
                    </div>
                    <div className="flex items-center gap-2 bg-muted rounded-full px-1">
                      <button onClick={() => remove(i.id)} className="p-1.5 hover:text-primary">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{cart[i.id]}</span>
                      <button onClick={() => add(i.id)} className="p-1.5 hover:text-primary">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-border space-y-4">
                <div className="flex justify-between text-lg">
                  <span className="text-foreground/70">Total</span>
                  <span className="font-display font-semibold text-accent">
                    {total.toFixed(2)}€
                  </span>
                </div>
                <button className="w-full rounded-full bg-primary text-primary-foreground py-3.5 font-medium hover:bg-primary/90 transition">
                  Finalizar encomenda (demo)
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
