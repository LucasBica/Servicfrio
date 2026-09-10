"use client";

import { Button } from "@heroui/react";
import { openWhatsApp } from "./whatsapp";

export function CtaSection() {
  return (
    <section className="bg-[#011023] px-6 py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">¿Querés contratar nuestros servicios?</h2>
          <p className="mt-4 text-lg text-slate-300">Escribinos y te respondemos con un presupuesto claro para tu equipo de refrigeración.</p>
        </div>
        <Button className="bg-[#00A3FF] px-8 font-semibold text-white hover:bg-[#0090e0]" size="lg" onPress={openWhatsApp}>
          Contactanos
        </Button>
      </div>
    </section>
  );
}
