"use client";

import { Button } from "@heroui/react";
import { openWhatsApp, WhatsAppIcon } from "./whatsapp";

const WHATSAPP_CTA_LABEL = "Solicitar presupuesto por WhatsApp";

type WhatsAppCtaButtonProps = {
  className?: string;
};

export function WhatsAppCtaButton({ className }: WhatsAppCtaButtonProps) {
  return (
    <Button className={`gap-2 bg-[#25D366] px-7 font-semibold text-white ${className ?? ""}`} size="lg" onPress={openWhatsApp}>
      <WhatsAppIcon className="h-5 w-5" />
      {WHATSAPP_CTA_LABEL}
    </Button>
  );
}
