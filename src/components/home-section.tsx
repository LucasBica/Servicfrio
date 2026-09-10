"use client";

import { Button } from "@heroui/react";
import { openWhatsApp, WhatsAppIcon } from "./whatsapp";

const repairItems = [
  {
    label: "Heladeras comerciales",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        <path
          d="M8 3.5h8A2.5 2.5 0 0 1 18.5 6v12A2.5 2.5 0 0 1 16 20.5H8A2.5 2.5 0 0 1 5.5 18V6A2.5 2.5 0 0 1 8 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M5.5 11h13M9.5 7v2M9.5 14.5v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Heladeras industriales",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        <path d="M4.5 19.5V8.75L12 4.5l7.5 4.25V19.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        <path d="M9.5 19.5v-5h5v5" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
        <path d="M4.5 19.5h15" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Centrales y rack frigoríficos",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        <path d="M7 16.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17 16.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9.5 14h5M7 11.5V8.75A1.75 1.75 0 0 1 8.75 7h6.5A1.75 1.75 0 0 1 17 8.75v2.75" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
        <path d="M12 7V4.5M9.5 4.5h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    ),
  },
] as const;

const trustItems = [
  {
    label: "Servicio rápido y confiable",
    icon: (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M13 3 5.5 13.5H12l-1 7.5L18.5 10.5H12L13 3Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Garantía en cada trabajo",
    icon: (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path
          d="M12 3.5 5.5 6.25v5.1c0 4.05 2.7 7.8 6.5 9.15 3.8-1.35 6.5-5.1 6.5-9.15v-5.1L12 3.5Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path d="m9.25 12 1.85 1.85L14.9 10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      </svg>
    ),
  },
] as const;

export function HomeSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-73px)] items-start overflow-hidden bg-[#011023] lg:items-center" id="inicio">
      <style>{`
        @keyframes hero-fade-up {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes hero-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .hero-anim-brand { animation: hero-fade-up 0.7s ease-out both; }
        .hero-anim-copy { animation: hero-fade-up 0.75s ease-out 0.12s both; }
        .hero-anim-list { animation: hero-fade-up 0.75s ease-out 0.22s both; }
        .hero-anim-cta { animation: hero-fade-up 0.75s ease-out 0.32s both; }
        .hero-anim-visual {
          animation:
            hero-fade-in 1s ease-out 0.15s both,
            hero-float 7s ease-in-out 1s infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-anim-brand,
          .hero-anim-copy,
          .hero-anim-list,
          .hero-anim-cta,
          .hero-anim-visual {
            animation: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(0,163,255,0.16),transparent_45%),radial-gradient(ellipse_at_85%_55%,rgba(255,140,0,0.08),transparent_40%),linear-gradient(180deg,#011023_0%,#050a12_50%,#011023_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 lg:py-20">
        <div className="text-left text-white">
          <div className="hero-anim-copy max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Que tu negocio no se quede sin frío</h1>
            <p className="mt-5 text-lg text-slate-200 sm:text-xl">
              Instalación, reparación y mantenimiento de equipos de refrigeración para comercios y gastronomía.
            </p>
          </div>

          <ul className="hero-anim-list mt-8 space-y-3 text-slate-100">
            {repairItems.map((item) => (
              <li className="flex items-center gap-3" key={item.label}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00A3FF]/35 bg-[#00A3FF]/10 text-[#00A3FF]">
                  {item.icon}
                </span>
                <span className="text-base sm:text-lg">{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="hero-anim-list mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {trustItems.map((item) => (
              <p className="flex items-center gap-2 text-sm text-slate-300" key={item.label}>
                <span className="text-[#FFB800]">{item.icon}</span>
                {item.label}
              </p>
            ))}
          </div>

          <div className="hero-anim-cta mt-10 hidden md:block">
            <Button className="gap-2 bg-[#25D366] px-7 font-semibold text-white" size="lg" onPress={openWhatsApp}>
              <WhatsAppIcon className="h-5 w-5" />
              Solicitar presupuesto por WhatsApp
            </Button>
          </div>
        </div>

        <div className="hero-anim-visual relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00A3FF]/20 blur-3xl"
          />
          <img
            alt="Central frigorífica y rack de compresores para cámara de frío"
            className="relative z-10 mx-auto h-auto w-full max-w-[560px] object-contain drop-shadow-[0_30px_60px_rgba(0,163,255,0.25)] lg:max-w-none"
            src="/5.png"
          />
        </div>
      </div>
    </section>
  );
}
