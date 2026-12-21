import { DE, FR, GB, SA, TR } from "country-flag-icons/react/3x2";
import type { Lang } from "@/components/i18n";

const flags = { tr: TR, en: GB, de: DE, fr: FR, ar: SA } as const;

export default function Flag({ lang, className = "" }: { lang: Lang; className?: string }) {
  const F = flags[lang];
  return <F aria-hidden="true" className={`inline-block h-[14px] w-[21px] shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(255,255,255,.15)] ${className}`} />;
}
