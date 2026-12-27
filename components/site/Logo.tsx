import { Mark } from "./icons";

/** The Kutluk Promosyon lockup: hexagon mark, KUTLUK in Unbounded, PROMOSYON spaced out beneath. */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="flex items-center gap-3">
      <Mark className={big ? "h-14 w-14" : "h-11 w-11 md:h-12 md:w-12"} />
      <span className="flex flex-col leading-none">
        <span className={`brand-word brand-shine ${big ? "text-[34px]" : "text-[22px] md:text-[26px]"}`}>{"Kutluk "}</span>
        <span className={`mt-1.5 font-[family-name:var(--font-brand)] font-semibold uppercase text-violet-hi ${big ? "text-[12px] tracking-[0.42em]" : "text-[9.5px] tracking-[0.38em] md:text-[10.5px]"}`}>
          Promosyon
        </span>
      </span>
    </span>
  );
}
