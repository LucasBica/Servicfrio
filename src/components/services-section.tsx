const services = [
  "Reparación de urgencia en cámaras frigoríficas y de congelado.",
  "Service de chillers, racks frigoríficos y freezers a glicol.",
  "Atención a gastronomía, industria cárnica, heladerías y comercios.",
  "Cobertura en Hurlingham y zonas aledañas.",
];

export function ServicesSection() {
  return (
    <section className="scroll-mt-24 bg-white px-6 py-24" id="servicios">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Servicios</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Servicio técnico de urgencia para cámaras frigoríficas</h2>
          <p className="mt-5 text-lg text-slate-600">
            Cuando se corta el frío, tu mercadería corre riesgo. Atendemos fallas en cámaras frigoríficas y de congelado con respuesta rápida para que el
            comercio no pierda stock ni deje de operar.
          </p>
          <ul className="mt-8 space-y-4 text-left text-slate-700">
            {services.map((service) => (
              <li className="flex gap-3" key={service}>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
        <img alt="Cámara frigorífica comercial" className="h-[420px] w-full rounded-3xl object-cover shadow-2xl" src="/2.png" />
      </div>
    </section>
  );
}
