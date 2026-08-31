"use client";

import { Button } from "@heroui/react";
import { openWhatsApp, WhatsAppIcon } from "./whatsapp";

export function FloatingWhatsAppButton() {
  return (
    <Button
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-900/25 transition hover:bg-[#1ebe5d]"
      isIconOnly
      onPress={openWhatsApp}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </Button>
  );
}
