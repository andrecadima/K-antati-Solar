"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { ArrowLeft, ArrowRight, Maximize, X } from "lucide-react";
import { BrandFirma, BrandLockup } from "./cinematic-brand";
import SceneShell from "./scene-shell";
import { LeadForm } from "./lead-form";
import { SunArc } from "./cinematic-nav";
import {
  cinematicAssets,
  installationSteps,
  services,
  specs,
} from "@/lib/cinematic-content";
const chapters = [
  "Introducción",
  "Tecnología",
  "Instalación",
  "Servicios",
  "Contacto",
];
const counts = [1, 2, 6, 1, 1];
export default function Presentation() {
  const [chapter, setChapter] = useState(0),
    [step, setStep] = useState(0),
    [form, setForm] = useState(false),
    [kiosk, setKiosk] = useState(false),
    [warning, setWarning] = useState(false),
    [idle, setIdle] = useState(false);
  const touch = useRef(0),
    activity = useRef(Date.now()),
    idleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const wake = useCallback(() => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 3000);
  }, []);
  useEffect(() => {
    setKiosk(new URLSearchParams(location.search).get("kiosco") === "1");
    wake();
    return () => clearTimeout(idleTimer.current);
  }, [wake]);
  const jump = useCallback((n: number) => {
    setChapter(n);
    setStep(0);
  }, []);
  const move = useCallback(
    (d: number) => {
      if (step + d >= 0 && step + d < counts[chapter]) setStep(step + d);
      else if (chapter + d >= 0 && chapter + d < 5) {
        setChapter(chapter + d);
        setStep(d > 0 ? 0 : counts[chapter + d] - 1);
      }
      wake();
    },
    [chapter, step, wake],
  );
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (form) return;
      if ((e.target as HTMLElement).matches("input,select,textarea")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        move(1);
      }
      if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        move(-1);
      }
      if (e.key === "Home") {
        e.preventDefault();
        jump(0);
      }
      if (e.key === "End") {
        e.preventDefault();
        jump(4);
      }
      if (/^[1-5]$/.test(e.key)) jump(Number(e.key) - 1);
      if (e.key.toLowerCase() === "f")
        void document.documentElement.requestFullscreen?.().catch(() => {});
      if (e.key === "Escape") location.href = "/";
      wake();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [move, jump, form, wake]);
  useEffect(() => {
    if (!kiosk) return;
    const reset = () => {
      activity.current = Date.now();
      setWarning(false);
    };
    ["pointerdown", "keydown", "input"].forEach((name) =>
      window.addEventListener(name, reset),
    );
    const timer = setInterval(() => {
      const elapsed = Date.now() - activity.current;
      setWarning(elapsed > 90000);
      if (elapsed > 100000) {
        setForm(false);
        jump(0);
        activity.current = Date.now();
        setWarning(false);
      }
    }, 1000);
    return () => {
      clearInterval(timer);
      ["pointerdown", "keydown", "input"].forEach((name) =>
        window.removeEventListener(name, reset),
      );
    };
  }, [kiosk, jump]);
  return (
    <main
      className={"cx cx-deck " + (idle ? "is-idle" : "")}
      data-chapter={chapter}
      onPointerMove={wake}
      onPointerDown={wake}
      onFocusCapture={wake}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (form) return;
        const delta = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(delta) > 60) move(delta < 0 ? 1 : -1);
      }}
    >
      <a
        className="cx-deck-brand"
        href="/"
        aria-label="K’antati Solar, salir al inicio"
      >
        <BrandFirma id="deck-brand" labelled={false} />
      </a>
      <section
        className={"cx-deck-slide cx-chapter-" + chapter}
        aria-roledescription="diapositiva"
        aria-label={chapter + 1 + " de 5: " + chapters[chapter]}
      >
        {chapter === 0 && (
          <>
            <picture className="cx-hero-image">
              <source
                media="(max-width:767px)"
                srcSet={cinematicAssets.heroMobile}
              />
              <img
                src={cinematicAssets.hero}
                width="2560"
                height="1440"
                alt="Vivienda de dos plantas, representación ilustrativa"
                fetchPriority="high"
              />
            </picture>
            <div className="cx-hero-scrim" />
            <div className="cx-deck-copy">
              <p className="cx-label">COCHABAMBA · ENERGÍA SOLAR RESIDENCIAL</p>
              <h1>El futuro de tu hogar comienza con el sol.</h1>
              <p className="cx-lead">
                Soluciones de energía solar para viviendas en Cochabamba.
              </p>
              <small>{cinematicAssets.caption}</small>
            </div>
          </>
        )}
        {chapter === 1 && (
          <>
            <div className="cx-deck-copy">
              <p className="cx-label">02 — TECNOLOGÍA</p>
              <h1>
                Un módulo.
                <br />
                Dos caras al sol.
              </h1>
              <div className="cx-specs">
                {specs.map(([v, t]) => (
                  <div key={v}>
                    <span>{v}</span>
                    <p>{t}</p>
                  </div>
                ))}
              </div>
              <p className="cx-note">
                Referencia ilustrativa: Bluesun N-Type bifacial. Producción
                variable según las condiciones de instalación.
              </p>
            </div>
            <div className="cx-deck-product">
              <SceneShell product back={step === 1} />
              <p className="cx-label">
                {step === 0 ? "CARA FRONTAL" : "CARA POSTERIOR"}
              </p>
            </div>
          </>
        )}
        {chapter === 2 && (
          <>
            <div className="cx-deck-house">
              <SceneShell stage={step + 1} />
              <div className="cx-stage-scrim" />
            </div>
            <div className="cx-deck-copy">
              <p className="cx-label">
                03 — INSTALACIÓN · ETAPA {step + 1} / 6
              </p>
              <h1>{installationSteps[step][0]}</h1>
              <p className="cx-lead">{installationSteps[step][1]}</p>
              <small>
                Representación ilustrativa. Cada etapa la realiza personal
                técnico.
              </small>
            </div>
          </>
        )}
        {chapter === 3 && (
          <>
            <figure>
              <img
                src={cinematicAssets.services}
                width="1200"
                height="1500"
                alt="Evaluación del techo, representación ilustrativa"
              />
              <figcaption>{cinematicAssets.caption}</figcaption>
            </figure>
            <div className="cx-deck-copy">
              <p className="cx-label">04 — SERVICIOS</p>
              <h1>Un solo equipo.</h1>
              <div className="cx-service-list">
                {services.map(([v, t], i) => (
                  <div key={v}>
                    <span className="cx-label">0{i + 1}</span>
                    <h3>{v}</h3>
                    <p>{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        {chapter === 4 && (
          <div className="cx-deck-copy">
            <BrandLockup id="deck-closing-brand" />
            <p className="cx-label">05 — TU PRÓXIMO PASO</p>
            <h1>Tu hogar puede dar el siguiente paso.</h1>
            <p className="cx-lead">
              Cuéntanos sobre tu vivienda y coordinamos el asesoramiento.
            </p>
            <button className="cx-button" onClick={() => setForm(true)}>
              Abrir formulario <span aria-hidden>↗</span>
            </button>
            <p className="cx-note">Cochabamba, Bolivia</p>
          </div>
        )}
      </section>
      <div className="cx-deck-controls">
        <SunArc value={chapter / 4} />
        <p aria-live="polite">
          <span className="cx-label">
            0{chapter + 1} · {chapters[chapter]}
          </span>
          {counts[chapter] > 1 && (
            <span>
              {" "}
              — {step + 1}/{counts[chapter]}
            </span>
          )}
        </p>
        <div>
          <button
            disabled={chapter === 0 && step === 0}
            aria-label="Anterior"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            disabled={chapter === 4}
            aria-label="Siguiente"
            onClick={() => move(1)}
          >
            <ArrowRight size={20} />
          </button>
          <button
            aria-label="Pantalla completa"
            onClick={() =>
              void document.documentElement
                .requestFullscreen?.()
                .catch(() => {})
            }
          >
            <Maximize size={18} />
          </button>
          <a href="/" aria-label="Salir de presentación">
            <X size={20} />
          </a>
        </div>
      </div>
      {form && <KioskModal close={() => setForm(false)} kiosk={kiosk} />}
      {warning && (
        <div className="notice" role="alert">
          ¿Sigues ahí? Toca la pantalla para continuar; la sesión se reiniciará
          por inactividad.
        </div>
      )}
    </main>
  );
}
function KioskModal({ close, kiosk }: { close: () => void; kiosk: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const n = ref.current?.querySelectorAll<HTMLElement>(
          "button,a,input,select,textarea",
        );
        if (!n?.length) return;
        const a = n[0],
          b = n[n.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          b.focus();
        } else if (!e.shiftKey && document.activeElement === b) {
          e.preventDefault();
          a.focus();
        }
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, []);
  return (
    <div
      className="kiosk-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Solicitar asesoramiento"
      ref={ref}
    >
      <div className="kiosk-content">
        <button className="button secondary" onClick={close}>
          <X size={18} />
          Cerrar formulario
        </button>
        <LeadForm kiosk={kiosk} onDone={close} />
      </div>
    </div>
  );
}
