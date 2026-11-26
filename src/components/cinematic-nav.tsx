"use client";
import { useEffect, useRef, useState } from "react";
import { BrandFirma } from "./cinematic-brand";
const links = [
  ["Tecnología", "tecnologia"],
  ["Instalación", "instalacion"],
  ["Servicios", "servicios"],
  ["Nosotros", "nosotros"],
  ["Contacto", "contacto"],
];
export function CxHeader() {
  const [open, setOpen] = useState(false),
    [solid, setSolid] = useState(false),
    [compact, setCompact] = useState(false);
  const header = useRef<HTMLElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => {
      const hero = document.getElementById("inicio");
      setCompact(window.scrollY > 24);
      setSolid(
        !!hero &&
          hero.getBoundingClientRect().bottom <=
            (header.current?.offsetHeight ?? 72) + 1,
      );
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);
  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <>
      <header
        ref={header}
        data-scale={compact ? "compact" : "hero"}
        className={"cx-nav " + (solid ? "is-solid" : "")}
      >
        <a href="#inicio" aria-label="K’antati Solar, inicio">
          <BrandFirma id="nav-brand" labelled={false} priority />
        </a>
        <div>
          <a className="cx-nav-cta" href="#contacto">
            Asesoramiento <span aria-hidden>↗</span>
          </a>
          <button
            ref={trigger}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="cx-menu"
          >
            Menú <span aria-hidden>☰</span>
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        id="cx-menu"
        data-scale={compact ? "compact" : "hero"}
        className="cx-menu"
        onCancel={close}
        onClose={() => setOpen(false)}
      >
        <div className="cx-menu-top">
          <BrandFirma id="menu-brand" />
          <button onClick={close} autoFocus>
            Cerrar <span aria-hidden>×</span>
          </button>
        </div>
        <nav aria-label="Navegación principal">
          {links.map(([label, id], i) => (
            <a key={id} href={"#" + id} onClick={close}>
              <span>0{i + 2}</span>
              {label}
              <span aria-hidden>↗</span>
            </a>
          ))}
          <a href="/presentacion">
            <span>↗</span>Modo presentación
          </a>
        </nav>
        <p>ENERGÍA SOLAR RESIDENCIAL · COCHABAMBA</p>
      </dialog>
    </>
  );
}
export function SunArc({ value = 0 }: { value?: number }) {
  const angle = Math.PI * (1 - value);
  return (
    <svg viewBox="0 0 100 54" width="100" height="54" aria-hidden="true">
      <path
        d="M5 49a45 45 0 0 1 90 0"
        fill="none"
        stroke="currentColor"
        opacity=".35"
      />
      <circle
        cx={50 + 45 * Math.cos(angle)}
        cy={49 - 45 * Math.sin(angle)}
        r="3"
        fill="#fdbe17"
      />
    </svg>
  );
}
