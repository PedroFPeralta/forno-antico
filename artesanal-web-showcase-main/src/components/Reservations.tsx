import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Calendar, Clock, Users, User, Mail, Phone, Check } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Nome muito curto").max(80),
  email: z.string().trim().email("Email inválido").max(120),
  phone: z.string().trim().min(9, "Telefone inválido").max(20),
  date: z.string().min(1, "Escolha uma data"),
  time: z.string().min(1, "Escolha uma hora"),
  guests: z.string().min(1),
});

const times = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"];

export function Reservations() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "20:00",
    guests: "2",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const onChange = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setDone(true);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="reservas" className="relative py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">Prenotazione</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold">
            Reserve a sua <em className="text-gradient-warm not-italic">mesa</em>
          </h2>
          <p className="mt-4 text-foreground/70">
            A sala tem apenas 12 mesas. Recomendamos reservar com 24h de antecedência.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 rounded-3xl bg-card border border-border p-6 md:p-10 shadow-[var(--shadow-card)]"
        >
          {done ? (
            <div className="text-center py-12">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/15">
                <Check className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-display text-3xl font-bold">Reserva confirmada!</h3>
              <p className="mt-3 text-foreground/70">
                Enviámos os detalhes para {form.email}. Mal podemos esperar para o receber.
              </p>
              <button
                onClick={() => setDone(false)}
                className="mt-6 text-sm text-accent underline hover:no-underline"
              >
                Fazer nova reserva
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid md:grid-cols-2 gap-5">
              <Field
                icon={<User className="h-4 w-4" />}
                label="Nome completo"
                value={form.name}
                onChange={(v) => onChange("name", v)}
                error={errors.name}
                placeholder="João Silva"
              />
              <Field
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => onChange("email", v)}
                error={errors.email}
                placeholder="joao@email.pt"
              />
              <Field
                icon={<Phone className="h-4 w-4" />}
                label="Telefone"
                value={form.phone}
                onChange={(v) => onChange("phone", v)}
                error={errors.phone}
                placeholder="912 345 678"
              />
              <Field
                icon={<Users className="h-4 w-4" />}
                label="Pessoas"
                type="select"
                value={form.guests}
                onChange={(v) => onChange("guests", v)}
                options={["1", "2", "3", "4", "5", "6", "7", "8"]}
              />
              <Field
                icon={<Calendar className="h-4 w-4" />}
                label="Data"
                type="date"
                value={form.date}
                onChange={(v) => onChange("date", v)}
                error={errors.date}
                min={today}
              />
              <Field
                icon={<Clock className="h-4 w-4" />}
                label="Hora"
                type="select"
                value={form.time}
                onChange={(v) => onChange("time", v)}
                options={times}
              />

              <button
                type="submit"
                className="md:col-span-2 mt-2 rounded-full bg-primary text-primary-foreground py-4 font-medium hover:bg-primary/90 hover:shadow-[var(--shadow-warm)] transition-all"
              >
                Confirmar reserva
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  options,
  min,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  options?: string[];
  min?: string;
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-xs uppercase tracking-wider text-foreground/60 mb-2">
        {icon} {label}
      </label>
      {type === "select" ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
        >
          {options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          min={min}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl bg-input border border-border px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-accent transition-colors"
        />
      )}
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
