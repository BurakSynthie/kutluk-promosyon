"use client";

import { dict, type Lang } from "@/components/i18n";

export function Sectors({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const items = [...t.trustItems, ...t.trustItems];
  return (
    <section aria-label={t.trustText} className="overflow-hidden bg-white pb-[52px] pt-6 md:pb-[70px]">
      <div data-marquee className="flex w-max" dir="ltr">
        {items.map((x: string, i: number) => (
          <span key={i} aria-hidden={i >= t.trustItems.length} className="display flex items-center gap-10 pe-10 text-[28px] text-ink">
            {x}
            <span className="inline-block h-2 w-2 rotate-45 bg-violet" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}
