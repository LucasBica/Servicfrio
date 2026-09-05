"use client";

import { Card } from "@heroui/react";

const testimonials = [
  {
    review:
      "Se nos paró la cámara de congelado un domingo y la mercadería estaba en riesgo. Vinieron rápido, diagnosticaron bien y dejaron todo funcionando el mismo día.",
    name: "Matías Fernández",
    role: "Dueño de heladería en Villa Tesei",
  },
  {
    review:
      "En la industria cárnica no podemos darnos el lujo de quedarnos sin frío. Servicfrio responde con urgencia y conoce bien cámaras y equipos industriales.",
    name: "Carolina Pereyra",
    role: "Encargada de planta frigorífica",
  },
  {
    review: "Nos arreglaron un chiller y después también el rack. Claros con el presupuesto, prolijos y siempre disponibles cuando hay una emergencia.",
    name: "Sergio Alvarez",
    role: "Propietario de comercio gastronómico",
  },
];

export function TestimonialsSection() {
  return (
    <section className="scroll-mt-24 bg-slate-50 px-6 py-24" id="testimonios">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Testimonios</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">Comercios que nos llaman cuando el frío no puede esperar</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card className="border border-slate-200 bg-white p-6 shadow-sm" key={testimonial.name}>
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
