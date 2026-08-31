"use client";

import { Accordion } from "@heroui/react";

const faqs = [
  {
    question: "¿Trabajan con urgencias?",
    answer:
      "Sí, atendemos urgencias según disponibilidad. Priorizamos comercios que necesitan recuperar frío para no perder mercadería.",
  },
  {
    question: "¿Hacen mantenimiento preventivo?",
    answer:
      "Sí. Armamos visitas programadas para revisar equipos, limpiar componentes, detectar fallas y reducir paradas inesperadas.",
  },
  {
    question: "¿Qué tipos de equipos reparan?",
    answer:
      "Trabajamos con cámaras frigoríficas, heladeras comerciales, freezers, exhibidoras y equipos de refrigeración para gastronomía.",
  },
  {
    question: "¿Cómo se solicita un presupuesto?",
    answer:
      "Podés escribir por WhatsApp con una descripción del equipo y la falla. Con esa información coordinamos la visita o una primera orientación.",
  },
];

export function FaqSection() {
  return (
    <section className="scroll-mt-24 bg-white px-6 py-24" id="preguntas-frecuentes">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
          Preguntas frecuentes
        </p>
        <h2 className="mt-4 text-center text-4xl font-bold tracking-tight text-slate-950">
          Lo que suelen consultar antes de pedir un service
        </h2>
        <Accordion className="mt-10 rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
          {faqs.map((faq) => (
            <Accordion.Item id={faq.question} key={faq.question}>
              <Accordion.Heading>
                <Accordion.Trigger className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-slate-950">
                  {faq.question}
                  <Accordion.Indicator className="h-5 w-5 text-slate-500" />
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body className="px-5 pb-5 text-slate-600">
                  {faq.answer}
                </Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
