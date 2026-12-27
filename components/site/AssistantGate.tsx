"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/components/i18n";
import type { AssistantText } from "@/components/text";

const Assistant = dynamic(() => import("./Assistant"), { ssr: false, loading: () => <Shell /> });

/** the empty phone, so nothing moves when the real one arrives */
function Shell() {
  return (
    <div className="relative mx-auto w-full max-w-[380px]" aria-hidden="true">
      <div className="phone-frame">
        <div>
          <div className="phone-screen" />
        </div>
      </div>
    </div>
  );
}

/** The assistant is a program of its own; it is fetched when the visitor comes near. */
export default function AssistantGate({ lang, t }: { lang: Lang; t: AssistantText }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setNear(true);
      },
      { rootMargin: "700px" }
    );
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} data-rise className="min-w-0">
      {near ? <Assistant lang={lang} t={t} /> : <Shell />}
    </div>
  );
}
