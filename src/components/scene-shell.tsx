"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
const Scene = dynamic(() => import("./solar-scene"), { ssr: false });
class SceneError extends Component<
  { children: ReactNode; onFail: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function SceneShell({
  stage = 9,
  product = false,
  back = false,
  sun = 0.3,
  controls,
  onLiveChange,
}: {
  stage?: number;
  product?: boolean;
  back?: boolean;
  sun?: number;
  controls?: ReactNode;
  onLiveChange?: (live: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null),
    identity = useRef(""),
    [visible, setVisible] = useState(false),
    [staticMode, setStatic] = useState(false),
    [ready, setReady] = useState(false),
    [capable, setCapable] = useState(false);
  useEffect(() => {
    identity.current = crypto.randomUUID();
    setStatic(matchMedia("(max-width:767px)").matches);
    const n = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const mobile = matchMedia("(max-width:767px)").matches;
    let supported = typeof WebGL2RenderingContext !== "undefined";
    if (!mobile) {
      const probe = document.createElement("canvas"),
        gl = probe.getContext("webgl2");
      supported = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }
    setCapable(
      supported && !n.connection?.saveData && (n.deviceMemory ?? 8) >= 4,
    );
    let inView = false;
    const activate = () => {
      if (inView && !document.hidden)
        window.dispatchEvent(
          new CustomEvent("kantati-scene", { detail: identity.current }),
        );
      else setVisible(false);
    };
    const choose = (e: Event) =>
      setVisible(
        (e as CustomEvent).detail === identity.current && !document.hidden,
      );
    window.addEventListener("kantati-scene", choose);
    document.addEventListener("visibilitychange", activate);
    const observer = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        activate();
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.removeEventListener("kantati-scene", choose);
      document.removeEventListener("visibilitychange", activate);
    };
  }, []);
  const live = capable && visible && !staticMode;
  useEffect(() => onLiveChange?.(live), [live, onLiveChange]);
  const poster = product
    ? "/posters/module-" + (back ? "back" : "front")
    : "/posters/stage-" + stage;
  return (
    <div
      ref={ref}
      className={
        "scene-shell " +
        (product ? "product-scene" : "") +
        (controls ? " story-scene" : "")
      }
      data-stage-view={stage}
      data-live={live}
    >
      <div className="scene-frame">
        <picture>
          {stage === 9 && !product && (
            <source
              type="image/avif"
              srcSet="/posters/stage-9-mobile.avif 780w, /posters/stage-9.avif 1200w"
              sizes="(max-width:767px) 100vw,55vw"
            />
          )}
          <img
            className="scene-poster"
            srcSet={poster + "-mobile.webp 780w, " + poster + ".webp 1200w"}
            sizes="(max-width:767px) 100vw,55vw"
            fetchPriority={!product && stage === 9 ? "high" : "auto"}
            src={poster + ".webp"}
            onError={(e) => {
              e.currentTarget.removeAttribute("srcset");
              e.currentTarget.src = "/house-fallback.svg";
              e.currentTarget.onerror = null;
            }}
            width="1200"
            height="900"
            loading={!product && stage === 9 ? "eager" : "lazy"}
            alt={
              product
                ? "Representación ilustrativa de un módulo fotovoltaico"
                : "Maqueta ilustrativa de una vivienda de dos plantas"
            }
          />
        </picture>
        {live && (
          <SceneError onFail={() => setStatic(true)}>
            <Scene
              stage={stage}
              product={product}
              back={back}
              sun={sun}
              onReady={() => setReady(true)}
              onFail={() => setStatic(true)}
            />
          </SceneError>
        )}
        <span className="scene-index">
          {product
            ? "OBJETO 01 / MÓDULO FOTOVOLTAICO"
            : "COCHABAMBA / ESTUDIO RESIDENCIAL"}
        </span>
        {!product && (stage === 2 || stage === 5 || stage === 9) && (
          <span className="scene-ref">
            <b>REF.</b>4 × 720 W · 2,88 kWp nominales
            <small>Representación ilustrativa · sujeta a evaluación</small>
          </span>
        )}
        {stage === 1 && (
          <span className="scene-caption">
            N ↑ · Orientación · Sombras · Espacio disponible
          </span>
        )}
        {stage === 6 && (
          <div className="equipment-labels" aria-hidden="true">
            <span>Protecciones DC</span>
            <span>Inversor</span>
            <span>Tablero · AC</span>
          </div>
        )}
        {stage === 7 && (
          <div className="commission-checks">
            <strong>Verificación técnica</strong>
            {[
              "Polaridad",
              "Tensión",
              "Continuidad",
              "Puesta a tierra",
              "Protecciones",
            ].map((s) => (
              <span key={s}>✓ {s}</span>
            ))}
          </div>
        )}
      </div>
      <div className="scene-toolbar">
        {controls}
        <button
          className="scene-mode"
          disabled={!capable}
          onClick={() => {
            if (staticMode)
              window.dispatchEvent(
                new CustomEvent("kantati-scene", { detail: identity.current }),
              );
            setStatic(!staticMode);
          }}
        >
          {!capable
            ? "Vista ilustrativa"
            : staticMode
              ? "Activar 3D"
              : ready
                ? "Versión estática"
                : "Vista ilustrativa"}
        </button>
      </div>
      {product && (
        <small className="module-ref">
          REF. Bluesun · 720 W nominales · N-Type bifacial
        </small>
      )}
    </div>
  );
}
