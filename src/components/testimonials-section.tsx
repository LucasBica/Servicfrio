"use client";

import { Card } from "@heroui/react";

const testimonials = [
  {
    review:
      "Nos resolvieron una falla en plena temporada y dejaron todo funcionando el mismo día. Fueron claros con el presupuesto y muy prolijos para trabajar.",
    name: "Matías Fernández",
    role: "Dueño de Heladería Grido",
  },
  {
    review:
      "Trabajamos con cámaras frigoríficas todos los días y necesitábamos alguien confiable. Servicfrio cumple, responde rápido y mantiene los equipos al día.",
    name: "Carolina Pereyra",
    role: "Encargada de almacén gastronómico",
  },
  {
    review:
      "Vinieron a revisar las exhibidoras, explicaron el problema sin vueltas y lo solucionaron. Desde entonces hacemos el mantenimiento preventivo con ellos.",
    name: "Sergio Alvarez",
    role: "Propietario de minimercado",
  },
];

export function TestimonialsSection() {
  return (
    <section className="scroll-mt-24 bg-slate-50 px-6 py-24" id="testimonios">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Testimonios
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
            Clientes que confían en Servicfrio
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              className="border border-slate-200 bg-white p-6 shadow-sm"
              key={testimonial.name}
            >
              <Card.Content className="space-y-5">
                <p className="text-xl tracking-wide text-amber-400" aria-label="5 estrellas">
                  ★★★★★
                </p>
                <p className="leading-7 text-slate-700">"{testimonial.review}"</p>
                <div>
                  <p className="font-semibold text-slate-950">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
