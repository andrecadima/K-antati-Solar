"use client";
import { useEffect, useRef, useState } from "react";
import SceneShell from "./scene-shell";
import { SunArc } from "./cinematic-nav";
import { installationSteps, specs } from "@/lib/cinematic-content";
export function TechnologyModule() {
  const [back, setBack] = useState(false);
  return (
    <div className="cx-tech-grid">
      <div>
        <h2>
          Un módulo.
          <br />
          Dos caras al sol.
        </h2>
        <p className="cx-lead">
          Celdas tipo N y cara posterior bifacial: el módulo capta la luz
          directa y también parte de la luz reflejada.
        </p>
        <div className="cx-specs">
          {specs.map(([value, text]) => (
            <div key={value}>
              <span>{value}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="cx-note">
          Referencia ilustrativa: Bluesun N-Type bifacial de 720 W. La
          producción real varía con la luz, la temperatura y la orientación.
          Modelo y ficha técnica definitivos según evaluación.
        </p>
      </div>
      <div>
        <SceneShell product back={back} />
        <div
          className="cx-face-toggle"
          role="group"
          aria-label="Cara del módulo"
        >
          <button aria-pressed={!back} onClick={() => setBack(false)}>
            Cara frontal
          </button>
          <button aria-pressed={back} onClick={() => setBack(true)}>
            Cara posterior
          </button>
        </div>
      </div>
    </div>
  );
}
export function InstallationStory() {
  const ref = useRef<HTMLDivElement>(null),
    progress = useRef(1),
    [stage, setStage] = useState(1),
    [enhanced, setEnhanced] = useState(false);
  useEffect(() => {
    setEnhanced(true);
    let frame = 0,
      lastStage = 1;
    const update = () => {
      frame = 0;
      const articles = Array.from(
        ref.current?.querySelectorAll<HTMLElement>(".cx-step") ?? [],
      );
      const vh = window.innerHeight,
        focus = matchMedia("(max-width:767px)").matches
          ? vh * 0.54 + 88
          : vh * 0.55;
      let index = 0;
      articles.forEach((article, i) => {
        if (article.getBoundingClientRect().top <= focus) index = i;
      });
      const rect = articles[index]?.getBoundingClientRect();
      if (rect) {
        progress.current = Math.min(
          1,
          Math.max(0, (focus - rect.top) / rect.height),
        );
        window.dispatchEvent(new Event("cx-scroll"));
      }
      if (lastStage !== index + 1) {
        lastStage = index + 1;
        setStage(index + 1);
      }
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const initialFrame = requestAnimationFrame(() => {
      if (/^#etapa-[1-6]$/.test(location.hash))
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ block: "start", behavior: "instant" });
      update();
    });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);
  return (
    <div
      ref={ref}
      className="cx-install-story"
      data-enhanced={enhanced}
      data-active-stage={stage}
    >
      <div className="cx-install-sticky">
        <SceneShell stage={stage} progressRef={progress} />
        <div className="cx-stage-scrim" />
        <div className="cx-stage-rail">
          <SunArc value={(stage - 1) / 5} />
          <span>ETAPA {stage} / 6</span>
          <nav aria-label="Etapas de instalación">
            {installationSteps.map((_, i) => (
              <a
                key={i}
                href={"#etapa-" + (i + 1)}
                aria-label={"Etapa " + (i + 1)}
                aria-current={stage === i + 1 ? "step" : undefined}
              >
                <span />
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="cx-steps">
        {installationSteps.map(([title, text], i) => (
          <article key={title} className="cx-step" id={"etapa-" + (i + 1)}>
            <div>
              <p className="cx-label">{String(i + 1).padStart(2, "0")} — 06</p>
              <h3>{title}</h3>
              <p>{text}</p>
              <small>Representación ilustrativa</small>
            </div>
            <img
              src={"/cinematic/install-" + (i + 1) + "-mobile.webp"}
              width="900"
              height="1125"
              loading="lazy"
              alt={"Etapa " + (i + 1) + ": " + title}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
