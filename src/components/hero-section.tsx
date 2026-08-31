"use client";

import { Button } from "@heroui/react";
import { openWhatsApp, WhatsAppIcon } from "./whatsapp";

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-73px)] items-center justify-center overflow-hidden"
      id="inicio"
    >
      <img
        alt="Técnico trabajando en un equipo de refrigeración comercial"
        className="absolute inset-0 h-full w-full object-cover"
        src="/1.jpg"
      />
      <div className="absolute inset-0 bg-slate-950/65" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
          Refrigeración comercial
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Servicio técnico para que tu negocio no se quede sin frío
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-200 sm:text-xl">
          Instalación, reparación y mantenimiento de equipos de refrigeración para comercios y
          gastronomía.
        </p>
        <Button
          className="mt-10 gap-2 bg-[#25D366] px-7 font-semibold text-white"
          size="lg"
          onPress={openWhatsApp}
        >
          <WhatsAppIcon className="h-5 w-5" />
          Solicitar presupuesto por WhatsApp
        </Button>
      </div>
    </section>
  );
}
