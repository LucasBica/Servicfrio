"use client";

import { Accordion } from "@heroui/react";

const faqs = [
  {
    question: "¿Atienden urgencias si se me rompe la cámara?",
    answer:
      "Sí. Priorizamos reparaciones de urgencia en cámaras frigoríficas y de congelado, porque sabemos que una falla pone en riesgo la mercadería del comercio. Escribinos por WhatsApp y coordinamos la visita lo antes posible.",
  },
  {
    question: "¿Qué equipos reparan?",
    answer:
      "Trabajamos con cámaras frigoríficas, cámaras de congelado, chillers, racks frigoríficos y freezers a glicol. Atendemos gastronomía, industria cárnica, heladerías y otros comercios con equipos industriales.",
  },
  {
    question: "¿En qué zona trabajan?",
    answer: "Somos de Hurlingham y atendemos ahí y por los alrededores. Si estás cerca, consultanos por WhatsApp y te confirmamos cobertura.",
  },
  {
    question: "¿Cómo pido un service de urgencia?",
    answer:
      "Mandanos un mensaje por WhatsApp con el tipo de equipo, qué falla notás y la ubicación del comercio. Con eso orientamos el diagnóstico y agendamos la reparación lo más rápido posible.",
  },
];

export function FaqSection() {
  return (
    <section className="scroll-mt-24 bg-white px-6 py-24" id="preguntas-frecuentes">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Preguntas frecuentes</p>
        <h2 className="mt-4 text-center text-4xl font-bold tracking-tight text-slate-950">Lo que suelen preguntar antes de pedirnos una urgencia</h2>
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
                <Accordion.Body className="px-5 pb-5 text-slate-600">{faq.answer}</Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
