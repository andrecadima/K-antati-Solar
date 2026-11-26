"use client";
import { browserId } from "@/lib/browser-id";
import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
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
  stage = 1,
  product = false,
  back = false,
  progressRef,
  controls,
  onLiveChange,
}: {
  stage?: number;
  product?: boolean;
  back?: boolean;
  sun?: number;
  progressRef?: RefObject<number>;
  controls?: ReactNode;
  onLiveChange?: (live: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null),
    identity = useRef("");
  const [visible, setVisible] = useState(false),
    [staticMode, setStatic] = useState(false),
    [capable, setCapable] = useState(false),
    [ready, setReady] = useState(false);
  useEffect(() => {
    identity.current = browserId();
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const mobile = matchMedia("(max-width:767px)").matches;
    let supported = typeof WebGL2RenderingContext !== "undefined";
    if (!mobile) {
      const probe = document.createElement("canvas"),
        gl = probe.getContext("webgl2");
      supported = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }
    setCapable(supported);
    let inView = false;
    const activate = () => {
      if (inView && !document.hidden)
        window.dispatchEvent(
          new CustomEvent("kantati-scene", { detail: identity.current }),
        );
      else setVisible(false);
    };
    const choose = (event: Event) => {
      const chosen =
        (event as CustomEvent).detail === identity.current && !document.hidden;
      setVisible(chosen);
      if (!chosen) setReady(false);
    };
    window.addEventListener("kantati-scene", choose);
    document.addEventListener("visibilitychange", activate);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        activate();
      },
      { threshold: 0.05 },
    );
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!connection?.saveData && !matchMedia("(max-width:767px)").matches)
            void import("./solar-scene");
          preload.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    if (ref.current) {
      observer.observe(ref.current);
      preload.observe(ref.current);
    }
    return () => {
      observer.disconnect();
      preload.disconnect();
      window.removeEventListener("kantati-scene", choose);
      document.removeEventListener("visibilitychange", activate);
    };
  }, []);
  const live = capable && visible && !staticMode;
  useEffect(() => onLiveChange?.(live), [live, onLiveChange]);
  const poster = product
    ? "/cinematic/module-" + (back ? "back" : "front")
    : "/cinematic/install-" + Math.min(6, stage);
  return (
    <div
      ref={ref}
      className={
        "scene-shell cx-scene " +
        (product ? "cx-product-scene" : "cx-house-scene")
      }
      data-stage-view={stage}
      data-live={live}
    >
      <div className="scene-frame">
        <picture>
          <source media="(max-width:767px)" srcSet={poster + "-mobile.webp"} />
          <img
            className="scene-poster"
            src={poster + ".webp"}
            width={product ? 1200 : 1920}
            height={product ? 1500 : 1080}
            loading="lazy"
            alt={
              product
                ? "Representación ilustrativa de un módulo fotovoltaico"
                : "Representación ilustrativa de una vivienda y su instalación solar"
            }
            onError={(e) => {
              e.currentTarget.src = "/house-fallback.svg";
              e.currentTarget.onerror = null;
            }}
          />
        </picture>
        {live && (
          <SceneError onFail={() => setStatic(true)}>
            <div
              className={"cx-canvas " + (ready ? "is-ready" : "")}
              aria-hidden="true"
            >
              <Scene
                stage={stage}
                product={product}
                back={back}
                progressRef={progressRef}
                onReady={() => setReady(true)}
                onFail={() => {
                  setStatic(true);
                  setReady(false);
                }}
              />
            </div>
          </SceneError>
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
                : "Cargando 3D…"}
        </button>
      </div>
    </div>
  );
}
