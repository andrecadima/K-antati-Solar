"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export const links = [
  ["beneficios", "Beneficios"],
  ["tecnologia", "Tecnología"],
  ["instalacion", "Instalación"],
  ["soluciones", "Soluciones"],
  ["nosotros", "Nosotros"],
  ["contacto", "Contacto"],
];
export function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null),
    toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    links.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) o.observe(el);
    });
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
      if (e.key === "Tab") {
        const n = navRef.current?.querySelectorAll<HTMLElement>("a,button");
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
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, [open]);
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <a href="/#inicio" aria-label="K’antati Solar, inicio">
          <img
            className="wordmark"
            src="/brand/wordmark.webp"
            alt=""
            width="200"
            height="30"
          />
        </a>
        <nav
          ref={navRef}
          aria-label="Principal"
          className={open ? "nav open" : "nav"}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"/#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          {open && (
            <>
              <a
                className="button primary mobile-menu-cta"
                href="/#contacto"
                onClick={() => setOpen(false)}
              >
                Solicitar asesoramiento <ArrowUpRight size={18} />
              </a>
              <button
                className="button secondary"
                onClick={() => setOpen(false)}
              >
                Cerrar menú
              </button>
            </>
          )}
        </nav>
        <a className="button primary header-cta" href="/#contacto">
          Solicitar asesoramiento <ArrowUpRight size={17} />
        </a>
        <button
          ref={toggleRef}
          className="icon menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
          <span>Menú</span>
        </button>
      </header>
    </>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
export function Arc() {
  return (
    <svg className="sun-arc" viewBox="0 0 480 220" aria-hidden="true">
      <path
        d="M20 200a220 180 0 0 1 440 0"
        fill="none"
        stroke="currentColor"
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
      <path
        d="M195 200v-40l45-30 45 30v40m-100-40 55-38 55 38m-65 40v-30h20v30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <g fill="currentColor" fontSize="10" fontFamily="monospace">
        <text x="10" y="218">
          AMANECER
        </text>
        <text x="206" y="22">
          MEDIODÍA
        </text>
        <text x="406" y="218">
          ATARDECER
        </text>
      </g>
      <circle cx="352" cy="45" r="13" fill="#FDBE17" />
      <path d="M10 201h460" stroke="currentColor" opacity=".25" />
    </svg>
  );
}
export function Footer() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    try {
      setReduce(localStorage.getItem("kantati-reduce") === "true");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduce);
  }, [reduce]);
  return (
    <footer>
      <div className="footer-top">
        <img
          src="/brand/lockup.webp"
          loading="lazy"
          alt="K’antati Solar"
          width="150"
          height="115"
        />
        <p>
          Energía solar para viviendas
          <br />
          en Cochabamba, Bolivia.
        </p>
        <div>
          <a href="/privacidad">Política de privacidad ↗</a>
          <a href="/presentacion">Modo presentación ↗</a>
          <button
            className="text-button"
            role="switch"
            aria-checked={reduce}
            onClick={() => {
              setReduce(!reduce);
              try {
                localStorage.setItem("kantati-reduce", String(!reduce));
              } catch {}
            }}
          >
            Reducir movimiento: {reduce ? "sí" : "no"}
          </button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 K’antati Solar</span>
        <span>
          Referencias ilustrativas. Cada vivienda requiere una evaluación.
        </span>
        <a href="/admin">Acceso del equipo</a>
      </div>
    </footer>
  );
}
