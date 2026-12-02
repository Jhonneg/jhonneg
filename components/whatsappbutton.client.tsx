"use client";

import { contact } from "@/constants/contact";
import { useLanguage } from "./language-provider.client";

export function WhatsAppButton({
  className = "btn-line mt-5 bg-plum-950",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { t } = useLanguage();
  const copy = t.contact;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(copy.whatsappMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`${copy.whatsappAction} (${copy.newTab})`}
    >
      {children ?? <>{copy.whatsappAction} ↗</>}
    </a>
  );
}
