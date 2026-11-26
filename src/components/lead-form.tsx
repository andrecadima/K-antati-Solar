"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { browserId } from "@/lib/browser-id";
export function LeadForm({
  kiosk = false,
  onDone,
}: {
  kiosk?: boolean;
  onDone?: () => void;
}) {
  const [pending, setPending] = useState(false),
    [success, setSuccess] = useState(""),
    [error, setError] = useState(""),
    [fields, setFields] = useState<Record<string, string[]>>({});
  const key = useRef(""),
    lock = useRef(false),
    summary = useRef<HTMLDivElement>(null),
    done = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (error) {
      summary.current?.focus();
      summary.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [error]);
  useEffect(() => {
    if (success) {
      done.current?.focus();
      done.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [success]);
  useEffect(() => {
    if (success && kiosk) {
      const t = setTimeout(() => {
        setSuccess("");
        key.current = "";
        onDone?.();
      }, 8000);
      return () => clearTimeout(t);
    }
  }, [success, kiosk, onDone]);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setPending(true);
    setError("");
    setFields({});
    const form = e.currentTarget,
      f = new FormData(form),
      v = Object.fromEntries(f);
    if (!key.current) key.current = browserId();
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": key.current,
        },
        body: JSON.stringify({
          ...v,
          bill: v.bill ? Number(v.bill) : null,
          consent: f.has("consent"),
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        setFields(data.fields || {});
        throw new Error(data.error);
      }
      setSuccess(String(v.name).split(" ")[0]);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Revisa tu conexión e intenta de nuevo; tus datos siguen en el formulario.",
      );
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  function input(name: string, label: string, type = "text", required = false) {
    return (
      <label className="field">
        {label}
        {!required && <span className="optional">Opcional</span>}
        <input
          name={name}
          type={type}
          required={required}
          maxLength={name === "name" || name === "zone" ? 100 : 150}
          autoComplete={
            kiosk
              ? "off"
              : name === "name"
                ? "name"
                : name === "phone"
                  ? "tel"
                  : name === "email"
                    ? "email"
                    : "off"
          }
          aria-invalid={!!fields[name]}
          aria-describedby={
            [
              name === "phone" ? "phone-help" : "",
              fields[name] ? name + "-error" : "",
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
        />
        {name === "phone" && (
          <small id="phone-help">Con o sin +591. Mínimo 8 dígitos.</small>
        )}
        {fields[name] && (
          <small className="error" id={`${name}-error`}>
            {fields[name][0]}
          </small>
        )}
      </label>
    );
  }
  if (success)
    return (
      <div className="form-success" ref={done} tabIndex={-1}>
        <Check size={40} />
        <h3>¡Gracias, {success}!</h3>
        <p>
          Recibimos tu solicitud. Te contactaremos por el canal que elegiste
          para coordinar el asesoramiento.
        </p>
        <button
          className="button secondary"
          onClick={() => {
            setSuccess("");
            key.current = "";
          }}
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  return (
    <form
      className="lead-form"
      noValidate
      onSubmit={submit}
      autoComplete={kiosk ? "off" : "on"}
    >
      <p className="eyebrow">TU PRÓXIMO PASO HACIA EL SOL</p>
      {error && (
        <div className="error-summary" role="alert" tabIndex={-1} ref={summary}>
          {error}
        </div>
      )}
      <fieldset>
        <legend>Tus datos</legend>
        {input("name", "Nombre completo", "text", true)}
        <div className="form-grid">
          {input("phone", "Teléfono o celular", "tel", true)}
          {input("zone", "Zona o barrio", "text", true)}
        </div>
      </fieldset>
      <fieldset>
        <legend>Cuéntanos un poco más</legend>
        <div className="form-grid">
          {input("email", "Correo electrónico", "email")}
          {input("bill", "Factura mensual aprox. (Bs)", "number")}
        </div>
        <label className="field">
          Canal de contacto
          <select name="channel">
            <option>WhatsApp</option>
            <option>Llamada</option>
            <option>Correo</option>
          </select>
        </label>
        <label className="field">
          Comentarios <span className="optional">Opcional</span>
          <textarea name="comments" rows={3} maxLength={2000} />
        </label>
      </fieldset>
      <div className="honeypot" aria-hidden="true">
        <label>
          Sitio web
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />{" "}
        <span>
          Acepto que K’antati Solar use mis datos para contactarme sobre esta
          solicitud.{" "}
          <a href="/privacidad" target="_blank" rel="noopener">
            Ver política de privacidad ↗
          </a>
        </span>
      </label>
      {fields.consent && <p className="error">{fields.consent[0]}</p>}
      <button className="button primary" disabled={pending} aria-busy={pending}>
        {pending ? "Enviando solicitud…" : "Quiero energía solar en mi hogar"}
        <ArrowUpRight size={19} />
      </button>
      <small>
        Usaremos tus datos para responder a tu solicitud. El registro necesita
        conexión al servidor.
      </small>
    </form>
  );
}
