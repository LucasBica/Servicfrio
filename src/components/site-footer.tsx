"use client";

import { Link } from "@heroui/react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#0866B8] px-6 py-8 text-center text-sm text-slate-300">
      <p>Servicfrio © 2026</p>
      <p className="mt-2 text-slate-200">Servicio técnico de cámaras frigoríficas en Hurlingham y alrededores</p>
      <p className="mt-2">
        Hecho con &lt;3 por{" "}
        <Link className="font-medium text-white underline-offset-4 hover:underline" href="https://www.linkedin.com/in/lucasbica" target="_blank">
          Lucas Bica
        </Link>
      </p>
    </footer>
  );
}
