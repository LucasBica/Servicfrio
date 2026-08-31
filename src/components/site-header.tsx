"use client";

import { Button, Header, Link } from "@heroui/react";

const navItems = [
  { id: "inicio", label: "Inicio" },
  { id: "servicios", label: "Servicios" },
  { id: "testimonios", label: "Testimonios" },
  { id: "preguntas-frecuentes", label: "Preguntas frecuentes" },
];

export function SiteHeader() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Header className="sticky top-0 z-50 border-b border-white/20 bg-[#0866B8] backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <Link className="flex items-center gap-3 text-lg font-semibold text-white" href="#inicio">
          <img
            alt="Isotipo de Servicfrio"
            className="h-10 w-10 rounded-full bg-white object-contain p-1"
            src="/isotipo_512.png"
          />
          Servicfrio
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Button
              className="px-2 text-sm font-medium text-slate-200 transition hover:text-white"
              key={item.id}
              onPress={() => scrollToSection(item.id)}
              variant="ghost"
            >
              {item.label}
            </Button>
          ))}
        </nav>
      </div>
    </Header>
  );
}
