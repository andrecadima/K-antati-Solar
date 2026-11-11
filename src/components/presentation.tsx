"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { ArrowLeft, ArrowRight, Maximize, X } from "lucide-react";
import SceneShell from "./scene-shell";
import { LeadForm } from "./lead-form";
import { SystemDiagram } from "./home";
import { stages, cutNote } from "@/lib/content";
const titles = [
  "Energía solar para viviendas en Cochabamba.",
  "El sol empieza en tu techo.",
  "Hablemos de los cortes de luz.",
  "Un módulo. Dos caras al sol.",
  "Un módulo es solo una parte.",
  "Así llevamos el sol a tu casa.",
  "Equipos y servicio. Una sola propuesta.",
  "Una configuración para tu hogar.",
  "La calidad se comprueba.",
  "Tu casa puede ser el siguiente paso.",
  "Gracias por mirar hacia el sol.",
];
const body = [
  "Tecnología fotovoltaica y acompañamiento técnico, de la evaluación al mantenimiento.",
  "Genera parte de tu electricidad. Un sistema personalizado. Un equipo que te acompaña.",
  cutNote,
  "REF. Bluesun N-Type bifacial · 720 W nominales. La producción cambia con las condiciones de instalación.",
  "Módulos, protecciones, inversor y tablero. Cada componente cumple una función.",
  "",
  "Source: equipos fotovoltaicos. Services: evaluación, diseño, instalación, puesta en marcha y soporte.",
  "Conexión a red, autoconsumo sin inyección o almacenamiento. Se define después de evaluar tu vivienda.",
  "Evaluamos. Diseñamos. Instalamos. Verificamos. Acompañamos.",
  "Cuéntanos sobre tu vivienda y coordinamos el asesoramiento.",
  "K’antati Solar · Cochabamba, Bolivia.",
];
export default function Presentation() {
  const [slide, setSlide] = useState(0),
    [stage, setStage] = useState(1),
    [auto, setAuto] = useState(false),
    [form, setForm] = useState(false),
    [kiosk, setKiosk] = useState(false),
    [warning, setWarning] = useState(false);
  const touch = useRef(0),
    activity = useRef(Date.now());
  useEffect(
    () => setKiosk(new URLSearchParams(location.search).get("kiosco") === "1"),
    [],
  );
  const move = useCallback(
    (d: number) => {
      if (slide === 5 && ((d > 0 && stage < 8) || (d < 0 && stage > 1))) {
        setStage((s) => s + d);
      } else {
        setSlide((s) => Math.max(0, Math.min(10, s + d)));
        if (d > 0) setStage(1);
        else setStage(8);
      }
    },
    [slide, stage],
  );
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (form) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        setAuto(false);
        move(1);
      }
      if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        setAuto(false);
        move(-1);
      }
      if (e.key === "Home") setSlide(0);
      if (e.key === "End") setSlide(10);
      if (e.key.toLowerCase() === "a") setAuto((a) => !a);
      if (e.key.toLowerCase() === "f")
        void document.documentElement.requestFullscreen?.().catch(() => {});
      if (e.key === "Escape") location.href = "/";
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [move, form]);
  useEffect(() => {
    if (!auto || form) return;
    const t = setInterval(() => move(1), 12000);
    return () => clearInterval(t);
  }, [auto, form, move]);
  useEffect(() => {
    if (!kiosk) return;
    const reset = () => {
      activity.current = Date.now();
      setWarning(false);
    };
    window.addEventListener("pointerdown", reset);
    window.addEventListener("keydown", reset);
    window.addEventListener("input", reset);
    const t = setInterval(() => {
      const elapsed = Date.now() - activity.current;
      setWarning(elapsed > 90000);
      if (elapsed > 100000) {
        setForm(false);
        setSlide(0);
        setAuto(false);
        activity.current = Date.now();
        setWarning(false);
      }
    }, 1000);
    return () => {
      clearInterval(t);
      window.removeEventListener("pointerdown", reset);
      window.removeEventListener("keydown", reset);
      window.removeEventListener("input", reset);
    };
  }, [kiosk]);
  return (
    <main
      className="presentation"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (form) return;
        const d = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(d) > 60) {
          setAuto(false);
          move(d < 0 ? 1 : -1);
        }
      }}
    >
      <div className="deck-header">
        <a href="/" aria-label="Salir al inicio">
          <img
            src="/brand/wordmark.webp"
            alt="K’antati Solar"
            width="170"
            height="36"
          />
        </a>
        <span>ENERGÍA SOLAR RESIDENCIAL / COCHABAMBA</span>
      </div>
      <section
        className="slide"
        aria-roledescription="diapositiva"
        aria-label={slide + 1 + " de 11: " + titles[slide]}
      >
        <div>
          <p className="eyebrow" style={{ color: "#fdbe17" }}>
            K’ANTATI SOLAR · {String(slide + 1).padStart(2, "0")} / 11
          </p>
          <h1>{slide === 5 ? stages[stage - 1][1] : titles[slide]}</h1>
          <p>{slide === 5 ? stages[stage - 1][2] : body[slide]}</p>
          {slide === 5 && (
            <p className="slide-count">
              ETAPA {stage} / 8 · {stages[stage - 1][0]}
            </p>
          )}
          {slide === 9 && (
            <button
              className="button primary"
              onClick={() => {
                setAuto(false);
                setForm(true);
              }}
            >
              Abrir formulario <ArrowRight size={18} />
            </button>
          )}
        </div>
        {slide === 4 ? (
          <SystemDiagram />
        ) : (
          <SceneShell product={slide === 3} stage={slide === 5 ? stage : 9} />
        )}
      </section>
      <div className="deck-controls">
        <button
          className="button secondary"
          disabled={slide === 0}
          onClick={() => {
            setAuto(false);
            move(-1);
          }}
        >
          <ArrowLeft size={18} />
          Anterior
        </button>
        <span className="slide-count" aria-live="polite">
          {String(slide + 1).padStart(2, "0")} / 11
        </span>
        <button
          className="button secondary"
          aria-pressed={auto}
          onClick={() => setAuto(!auto)}
        >
          {auto ? "Pausar" : "Reproducir"} presentación
        </button>
        <button
          className="icon fullscreen"
          aria-label="Pantalla completa"
          onClick={() =>
            void document.documentElement.requestFullscreen?.().catch(() => {})
          }
        >
          <Maximize />
        </button>
        <a className="button secondary" href="/">
          Salir
        </a>
        <button
          className="button primary"
          disabled={slide === 10}
          onClick={() => {
            setAuto(false);
            move(1);
          }}
        >
          Siguiente
          <ArrowRight size={18} />
        </button>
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
