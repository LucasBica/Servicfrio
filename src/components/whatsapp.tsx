export const whatsappUrl = "https://wa.me/5491162031023";

export function openWhatsApp() {
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <img
      alt=""
      aria-hidden="true"
      className={className}
      src="/Print_Glyph_White_CMYK_2026.svg"
    />
  );
}
