"use client";

import { useEffect, useState } from "react";

export const sectionIds = [
  "home",
  "urunler",
  "fiyatlar",
  "esanslar",
  "uretim",
  "sorular",
  "iletisim",
];

export const sectionHrefs = sectionIds.map((id) => `#${id}`);

export function setActiveSectionInstant(id: string) {
  window.dispatchEvent(new CustomEvent("kutluk-active-section", { detail: id }));
}

export default function useActiveSection() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      const checkLine = 150;
      let current = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();

        if (rect.top <= checkLine) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    const onInstant = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setActiveId(customEvent.detail);
      }
    };

    const onHashChange = () => {
      const id = window.location.hash.replace("#", "");
      if (sectionIds.includes(id)) {
        setActiveId(id);
        window.setTimeout(updateActive, 450);
      }
    };

    updateActive();

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("kutluk-active-section", onInstant);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("kutluk-active-section", onInstant);
    };
  }, []);

  return activeId;
}
