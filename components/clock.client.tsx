"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./language-provider.client";

/** Small desktop widget showing the current time in São Paulo. */
export default function Clock({ className = "" }: { className?: string }) {
  const { locale, t } = useLanguage();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const zone = { timeZone: "America/Sao_Paulo" } as const;
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">
        <span>clock.exe</span>
        <span className="text-cream/60">{t.clock.title}</span>
      </div>
      <div className="px-3 py-2 font-pixel text-pixel text-cream">
        <p className="capitalize">
          {now
            ? now.toLocaleDateString(locale, {
                ...zone,
                weekday: "long",
                day: "numeric",
                month: "short",
              })
            : "—"}
        </p>
        <p className="text-3xl tabular-nums text-amber" suppressHydrationWarning>
          {now
            ? now.toLocaleTimeString(locale, { ...zone, hour12: false })
            : "--:--:--"}
        </p>
        <p className="text-cream/60">São Paulo · UTC−3</p>
      </div>
    </div>
  );
}
