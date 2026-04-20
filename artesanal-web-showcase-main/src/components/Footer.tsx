import { Pizza, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 px-5 md:px-8 py-12 md:py-16">
      <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <a href="#" className="flex items-center gap-2">
            <Pizza className="h-6 w-6 text-primary" />
            <span className="font-display text-2xl font-bold">
              Forno <span className="text-accent">Antico</span>
            </span>
          </a>
          <p className="mt-4 text-sm text-foreground/65 max-w-sm">
            Pizza napolitana artesanal cozida em forno a lenha. Lisboa, desde 2018.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-background border border-border hover:border-accent hover:text-accent transition"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
            Navegação
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground/70">
            <li><a href="#menu" className="hover:text-accent">Menu</a></li>
            <li><a href="#chef" className="hover:text-accent">Sugestão do Chef</a></li>
            <li><a href="#reservas" className="hover:text-accent">Reservas</a></li>
            <li><a href="#contactos" className="hover:text-accent">Contactos</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
            Legal
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground/70">
            <li><a href="#" className="hover:text-accent">Política de Privacidade</a></li>
            <li><a href="#" className="hover:text-accent">Termos & Condições</a></li>
            <li><a href="#" className="hover:text-accent">Livro de Reclamações</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-foreground/50">
        <p>© 2026 Sesimbra Labs — Desenvolvido em Sesimbra</p>
        <p>Feito com 🔥 e farinha 00 em Lisboa.</p>
      </div>
    </footer>
  );
}
