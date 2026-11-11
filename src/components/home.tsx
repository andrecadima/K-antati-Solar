"use client";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Sun,
  Check,
} from "lucide-react";
import { Header, Footer, Label, Arc } from "./shared";
import SceneShell from "./scene-shell";
import { LeadForm } from "./lead-form";
import { stages, benefits, cutNote } from "@/lib/content";
export function SystemDiagram() {
  return (
    <div className="system-diagram">
      {[
        "Módulos",
        "Protecciones DC",
        "Inversor",
        "Protecciones AC",
        "Tu casa",
      ].map((s, i) => (
        <div key={s}>
          <span className="diagram-icon">
            {i === 0 ? "▦" : i === 2 ? "↝" : i === 4 ? "⌂" : "⊕"}
          </span>
          <strong>{s}</strong>
          <small>
            {
              [
                "Generan corriente continua",
                "Permiten aislar y proteger",
                "Convierte a corriente alterna",
                "Protegen la conexión",
                "Aprovecha la energía solar",
              ][i]
            }
          </small>
          {i < 4 && <span className="diagram-arrow">→</span>}
        </div>
      ))}
    </div>
  );
}
export function Solutions() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <div className="diptych">
        <div>
          <Label>K’ANTATI SOLAR SOURCE</Label>
          <h3>La tecnología.</h3>
          <p>
            Los componentes para generar y aprovechar energía solar en tu casa.
          </p>
          <ul>
            {[
              "Módulos fotovoltaicos",
              "Inversores",
              "Estructuras de soporte",
              "Cableado y conexiones",
              "Protecciones eléctricas",
              "Baterías, cuando tu caso lo justifica",
            ].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div data-surface="night">
          <Label>K’ANTATI SOLAR SERVICES</Label>
          <h3>El acompañamiento.</h3>
          <p>
            Todo lo que necesita tu proyecto, de la evaluación al mantenimiento.
          </p>
          <ul>
            {[
              "Asesoramiento y evaluación técnica",
              "Diseño y dimensionamiento",
              "Transporte e instalación",
              "Pruebas y puesta en marcha",
              "Mantenimiento y soporte posventa",
            ].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="modalities">
        <h3>Una configuración para tu forma de vivir.</h3>
        <div role="tablist" aria-label="Modalidades" className="tabs">
          {[
            "Conectado a la red",
            "Autoconsumo sin inyección",
            "Con baterías",
          ].map((s, i) => (
            <button
              role="tab"
              id={"mode-" + i}
              aria-controls="mode-panel"
              aria-selected={tab === i}
              key={s}
              onClick={() => setTab(i)}
            >
              {s}
            </button>
          ))}
        </div>
        <p role="tabpanel" id="mode-panel" aria-labelledby={"mode-" + tab}>
          {
            [
              "Tu casa aprovecha la energía solar y mantiene su conexión a la red. La modalidad y los procedimientos con la distribuidora se revisan durante la evaluación.",
              "El sistema se configura para aprovechar energía solar sin entregar excedentes a la red, según el diseño técnico de tu vivienda.",
              "El almacenamiento puede evaluarse si necesitas reservar energía. Equipos, capacidad y funcionamiento se definen según tus necesidades y factibilidad.",
            ][tab]
          }
        </p>
      </div>
    </>
  );
}
export function InstallStory() {
  const [stage, setStage] = useState(1);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mobile = innerWidth < 768;
      const sticky = document
        .querySelector(".stage-sticky")
        ?.getBoundingClientRect();
      const target = mobile
        ? 60 + (sticky?.height || innerHeight * 0.46) + 80
        : innerHeight * 0.5;
      let nearest = 1,
        distance = Infinity;
      document.querySelectorAll<HTMLElement>("[data-stage]").forEach((el) => {
        const y = el.querySelector("h3")!.getBoundingClientRect().top;
        const d = Math.abs(y - target);
        if (d < distance) {
          distance = d;
          nearest = Number(el.dataset.stage);
        }
      });
      setStage(nearest);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    schedule();
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  function go(n: number) {
    document.getElementById("etapa-" + n)?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: innerWidth < 768 ? "start" : "center",
    });
    setStage(n);
  }
  return (
    <div className="install-story">
      <div className="stage-copy">
        {stages.map(([label, title, body], i) => (
          <article key={label} data-stage={i + 1} id={"etapa-" + (i + 1)}>
            <Label>
              ETAPA {String(i + 1).padStart(2, "0")} / 08 · {label}
            </Label>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <div className="stage-sticky">
        <SceneShell
          stage={stage}
          controls={
            <div className="stage-controls">
              <button
                aria-label="Etapa anterior"
                disabled={stage === 1}
                onClick={() => go(stage - 1)}
              >
                <ArrowLeft size={18} />
              </button>
              <label className="mobile-stage-select">
                <span className="sr-only">Etapa de instalación</span>
                <select
                  aria-label="Etapa de instalación"
                  value={stage}
                  onChange={(e) => go(Number(e.target.value))}
                >
                  {stages.map((s, i) => (
                    <option key={s[0]} value={i + 1}>
                      {i + 1} / 8
                    </option>
                  ))}
                </select>
              </label>
              <div className="stage-dots">
                {stages.map((s, i) => (
                  <button
                    key={s[0]}
                    aria-label={"Etapa " + (i + 1) + ": " + s[0]}
                    aria-current={stage === i + 1 ? "step" : undefined}
                    onClick={() => go(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button
                aria-label="Etapa siguiente"
                disabled={stage === 8}
                onClick={() => go(stage + 1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          }
        />
        <span className="sr-only" aria-live="polite">
          Etapa {stage} de 8: {stages[stage - 1][0]}
        </span>
      </div>
    </div>
  );
}
export default function Home() {
  const [sun, setSun] = useState(0.3),
    [liveHero, setLiveHero] = useState(false),
    [back, setBack] = useState(false),
    [anatomy, setAnatomy] = useState(0);
  return (
    <>
      <Header />
      <main id="contenido">
        <section id="inicio" className="hero">
          <div className="hero-copy">
            <Label>ENERGÍA SOLAR RESIDENCIAL · COCHABAMBA</Label>
            <h1>
              Que el sol de Cochabamba trabaje para <span>tu casa.</span>
            </h1>
            <p className="lead">
              Equipos fotovoltaicos y servicio completo para tu hogar.
              Evaluamos, instalamos y te acompañamos después.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contacto">
                Solicitar asesoramiento <ArrowUpRight size={20} />
              </a>
              <a className="text-link" href="#instalacion">
                Ver cómo se instala <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-spec">
              <span>VIVIENDAS DE HASTA 2 PLANTAS</span>
              <span>EQUIPOS + INSTALACIÓN + SOPORTE</span>
              <span>ATENCIÓN EN COCHABAMBA</span>
            </div>
          </div>
          <div className="hero-visual">
            <SceneShell sun={sun} onLiveChange={setLiveHero} />
            {liveHero && (
              <label className="sun-control">
                <Sun size={18} />
                <span>Mueve el sol</span>
                <input
                  aria-label="Mueve el sol de mañana a tarde"
                  type="range"
                  min="0"
                  max="1"
                  step=".01"
                  value={sun}
                  onChange={(e) => setSun(Number(e.target.value))}
                />
              </label>
            )}
          </div>
          <div className="hero-bottom">
            <span>EL SOL ES EL COMIENZO. NOSOTROS TE ACOMPAÑAMOS.</span>
            <a href="/presentacion">Explorar en modo presentación ↗</a>
          </div>
        </section>
        <section id="beneficios" className="section benefits">
          <div className="sticky-heading">
            <Label>LÁMINA 01 · BENEFICIOS</Label>
            <h2>Lo que cambia cuando tu casa produce parte de su energía.</h2>
            <p>
              Cada vivienda es distinta. Estos beneficios dependen de tu
              consumo, de tu techo y del sistema que diseñemos para ti.
            </p>
            <aside className="honest">
              <strong>Sobre los cortes de luz</strong>
              <p>{cutNote}</p>
            </aside>
          </div>
          <div className="benefit-ledger">
            {benefits.map(([title, body], i) => (
              <article key={title}>
                <span className="number">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  {i === 0 && (
                    <>
                      <Arc />
                      <small>
                        La producción sigue a la luz del día y cambia con el
                        clima y la estación.
                      </small>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          id="tecnologia"
          data-surface="night"
          className="section technology"
        >
          <div className="section-intro">
            <Label>LÁMINA 02 · TECNOLOGÍA</Label>
            <h2>
              Un módulo.
              <br />
              Dos caras al sol.
            </h2>
            <p className="lead">
              Explora la tecnología fotovoltaica de nuestra configuración de
              referencia.
            </p>
          </div>
          <div className="technology-grid">
            <div className="anatomy">
              {[
                [
                  "Celdas tipo N",
                  "Transforman la luz del sol en electricidad de corriente continua.",
                ],
                [
                  "Cara posterior bifacial",
                  "También capta luz reflejada. Su aporte depende de la instalación y de la superficie que la rodea.",
                ],
                [
                  "720 W nominales",
                  "Potencia medida en condiciones estándar de prueba. La producción real cambia con la luz, la temperatura y la orientación.",
                ],
                [
                  "Caja de conexiones",
                  "Conecta el módulo con el resto del sistema.",
                ],
              ].map(([title, body], i) => (
                <button
                  key={title}
                  aria-pressed={anatomy === i}
                  onClick={() => {
                    setAnatomy(i);
                    setBack(i === 1 || i === 3);
                  }}
                >
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </button>
              ))}
              <p className="reference-note">
                REF. Bluesun · N-Type bifacial · 720 W<br />4 módulos · 2,88 kWp
                nominales. Modelo y especificaciones definitivas sujetos a
                evaluación y ficha técnica.
              </p>
            </div>
            <div>
              <SceneShell product back={back} />
              <div className="tabs">
                <button aria-pressed={!back} onClick={() => setBack(false)}>
                  Cara frontal
                </button>
                <button aria-pressed={back} onClick={() => setBack(true)}>
                  Cara posterior
                </button>
              </div>
            </div>
          </div>
          <div className="system">
            <h3>Un módulo es solo una parte.</h3>
            <SystemDiagram />
            <small>
              Estructura de soporte y cableado completan el sistema. Baterías
              opcionales, según evaluación.
            </small>
          </div>
        </section>
        <section id="instalacion" className="installation section">
          <div className="section-intro">
            <Label>LÁMINA 03 · INSTALACIÓN</Label>
            <h2>
              Así llevamos la energía
              <br />
              solar a tu casa.
            </h2>
            <p className="lead">
              Ocho etapas, de la primera conversación al soporte posterior.
            </p>
            <small>
              Contenido educativo. Cada etapa la realiza personal técnico; no es
              una guía de instalación por cuenta propia.
            </small>
            <a className="text-link" href="#soluciones">
              Saltar la guía de instalación ↓
            </a>
          </div>
          <InstallStory />
          <div className="conversion">
            <div>
              <Label>EL PRIMER PASO ES CONVERSAR</Label>
              <h3>¿Quieres saber qué necesita tu casa?</h3>
            </div>
            <a className="button primary" href="#contacto">
              Quiero energía solar en mi hogar <ArrowUpRight size={20} />
            </a>
          </div>
        </section>
        <section id="soluciones" className="section">
          <Label>LÁMINA 04 · SOLUCIONES</Label>
          <h2>
            Equipos y servicio.
            <br />
            Una sola propuesta.
          </h2>
          <Solutions />
        </section>
        <section id="nosotros" className="section about">
          <Label>LÁMINA 05 · NOSOTROS</Label>
          <div className="about-grid">
            <h2>
              Acompañamiento técnico cercano.
              <br />
              Energía que empieza
              <br />
              en casa.
            </h2>
            <div>
              <p className="lead">
                Somos K’antati Solar. Nuestra propuesta une tecnología
                fotovoltaica y acompañamiento técnico para viviendas en
                Cochabamba.
              </p>
              <p>
                Creemos que la transición a la energía solar comienza
                entendiendo tu hogar. Por eso evaluamos primero y diseñamos una
                solución adaptada a tus necesidades.
              </p>
            </div>
          </div>
          <div className="quality">
            {["Recepción", "Diseño", "Montaje", "Pruebas", "Entrega"].map(
              (s, i) => (
                <div key={s}>
                  <Check size={18} />
                  <small>0{i + 1}</small>
                  <strong>{s}</strong>
                </div>
              ),
            )}
          </div>
        </section>
        <section id="contacto" className="section contact">
          <div>
            <Label>LÁMINA 06 · CONTACTO</Label>
            <h2>
              Cuéntanos
              <br />
              sobre tu casa.
            </h2>
            <p className="lead">
              Déjanos tus datos y te contactamos para coordinar el asesoramiento
              y la evaluación de tu vivienda.
            </p>
            <ol className="next-steps">
              <li>Recibimos tu solicitud.</li>
              <li>Te contactamos por el canal que prefieras.</li>
              <li>Coordinamos la evaluación de tu techo y tu consumo.</li>
            </ol>
            <Arc />
            <p>
              Atendemos viviendas unifamiliares de hasta dos plantas en
              Cochabamba.
            </p>
          </div>
          <LeadForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
