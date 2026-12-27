"use client";

import { useEffect } from "react";
import { stopScroll } from "./scroll";

/** Behaviour of the header: hides on the way down, opens the menu and the language list. */
export default function HeaderLogic() {
  useEffect(() => {
    const root = document.documentElement;
    const bar = document.getElementById("bar")!;
    const menu = document.getElementById("site-menu")!;
    const burger = document.getElementById("burger")!;
    const lang = document.getElementById("lang")!;
    const langBtn = lang.querySelector("button")!;

    const setMenu = (open: boolean) => {
      if (open === (root.dataset.menu === "open")) return;
      if (open) root.dataset.menu = "open";
      else delete root.dataset.menu;
      menu.inert = !open;
      burger.setAttribute("aria-expanded", String(open));
      stopScroll(open);
      setLang(false);
    };
    const setLang = (open: boolean) => {
      lang.toggleAttribute("data-open", open);
      langBtn.setAttribute("aria-expanded", String(open));
    };

    // what sticks to the top of the screen makes room for the bar (set on that element alone: a change on the
    // root would make the browser restyle the whole page)
    const room = (shown: boolean) => document.querySelector<HTMLElement>("[data-under-bar]")?.style.setProperty("--bar", shown ? "84px" : "0px");

    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      bar.toggleAttribute("data-solid", y > 40);
      if (Math.abs(y - last) < 6) return;
      const away = y > last && y > 400;
      bar.toggleAttribute("data-away", away);
      room(!away);
      last = y;
      if (lang.hasAttribute("data-open")) setLang(false);
    };
    room(true);
    onScroll();

    const onBurger = () => setMenu(root.dataset.menu !== "open");
    const onLang = () => setLang(!lang.hasAttribute("data-open"));
    // a link inside the menu closes it; section links then glide there (see Motion)
    const onMenu = (e: MouseEvent) => (e.target as Element).closest("a") && setMenu(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.dataset.menu === "open") burger.focus();
      setMenu(false);
      setLang(false);
    };
    const onDown = (e: PointerEvent) => !lang.contains(e.target as Node) && setLang(false);
    // switching language keeps the section you are in
    const onSwitch = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("[data-lang-link]");
      if (a && location.hash && !a.hash && location.pathname.split("/").length < 3) a.hash = location.hash;
    };
    // the wide menu has no full-screen version
    const wide = matchMedia("(min-width: 1280px)");
    const onWide = () => wide.matches && setMenu(false);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("click", onSwitch, true);
    burger.addEventListener("click", onBurger);
    langBtn.addEventListener("click", onLang);
    menu.addEventListener("click", onMenu);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("click", onSwitch, true);
      burger.removeEventListener("click", onBurger);
      langBtn.removeEventListener("click", onLang);
      menu.removeEventListener("click", onMenu);
      wide.removeEventListener("change", onWide);
    };
  }, []);
  return null;
}
