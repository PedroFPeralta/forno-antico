import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { ChefSuggestion } from "@/components/ChefSuggestion";
import { Reservations } from "@/components/Reservations";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forno Antico — Pizza Napolitana Artesanal em Lisboa" },
      {
        name: "description",
        content:
          "Pizza napolitana feita à mão, fermentada 48h e cozida em forno a lenha. Reserve a sua mesa no coração de Lisboa.",
      },
      { property: "og:title", content: "Forno Antico — Pizza Napolitana Artesanal" },
      {
        property: "og:description",
        content:
          "Massa lenta, ingredientes de Itália, fogo de lenha. A verdadeira tradição napolitana em Lisboa.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Menu />
      <ChefSuggestion />
      <Reservations />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
