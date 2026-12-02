"use client";

import { useLanguage } from "./language-provider.client";
import { DataStrip, LabelledColumn } from "./retro";

// base64 of "From endpoint to deploy: Node.js, Express, MongoDB, Socket.io, Docker, GitHub Actions, AWS EC2".
const strip =
  "RnJvbSBlbmRwb2ludCB0byBkZXBsb3k6IE5vZGUuanMsIEV4cHJlc3MsIE1vbmdvREIsIFNvY2tldC5pbywgRG9ja2VyLCBHaXRIdWIgQWN0aW9ucywgQVdTIEVDMg==";

/** Big-type section summarising the kinds of work shown in the projects. */
export default function Evidence() {
  const { t } = useLanguage();
  const items = (["api", "realtime", "delivery", "ai"] as const).map(
    (key) => t.evidence[key],
  );

  return (
    <section aria-labelledby="evidence-title" className="shell py-16 md:py-24">
      <div className="corners px-4 py-8 text-cream/40 md:px-8 md:py-12">
        <h2
          id="evidence-title"
          className="text-center font-display text-mega font-semibold text-cream"
        >
          {t.evidence.title}
        </h2>
      </div>
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_9rem]">
        {items.map((item) => (
          <LabelledColumn key={item.label} label={item.label}>
            <p className="text-base leading-7 text-cream/90">{item.text}</p>
          </LabelledColumn>
        ))}
        <div className="hidden lg:block">
          <p aria-hidden="true" className="font-pixel text-pixel text-gold">
            [B.64]
          </p>
          <DataStrip text={strip} className="mt-6" />
        </div>
      </div>
    </section>
  );
}
