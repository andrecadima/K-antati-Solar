"use client";
import { useEffect, useState } from "react";
import SolarScene from "./solar-scene";
export default function Preview() {
  const [config, setConfig] = useState<{
    stage: number;
    product: boolean;
    back: boolean;
    hero:boolean;
  } | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setConfig({
      stage: Number(p.get("stage") || 9),
      product: p.get("product") === "1",
      back: p.get("back") === "1",
      hero:p.get("hero")==="1",
    });
  }, []);
  return (
    <main style={{ width: "100vw", height: "100dvh" }}>
      {config && (
        <SolarScene
          {...config}
          onReady={() => (document.documentElement.dataset.ready = "true")}
          onFail={() => (document.documentElement.dataset.ready = "failed")}
        />
      )}
    </main>
  );
}
