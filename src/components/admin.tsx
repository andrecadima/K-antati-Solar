"use client";
import { useEffect, useRef, useState } from "react";
import { X, LogOut, Download, ArrowUpRight } from "lucide-react";
import type { Lead } from "@/lib/db";
import { statuses } from "@/lib/validation";
type Note = { id: string; lead_id: string; body: string; created_at: string };
const dialogStack: symbol[] = [];
function useDialog(
  ref: React.RefObject<HTMLDivElement | null>,
  close: () => void,
) {
  useEffect(() => {
    const token = Symbol();
    dialogStack.push(token);
    const previous = document.activeElement as HTMLElement;
    const el = ref.current;
    el?.querySelector<HTMLElement>("button,input,select")?.focus();
    function key(e: KeyboardEvent) {
      if (dialogStack.at(-1) !== token) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const nodes = el?.querySelectorAll<HTMLElement>(
          'button:not(:disabled),a,input,select,textarea,[tabindex="0"]',
        );
        if (!nodes?.length) return;
        const a = nodes[0],
          b = nodes[nodes.length - 1];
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
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialogStack.splice(dialogStack.indexOf(token), 1);
      document.removeEventListener("keydown", key);
      document.body.style.overflow = old;
      previous?.focus();
    };
  }, []);
}
export function Login() {
  const [error, setError] = useState(""),
    [pending, setPending] = useState(false),
    [show, setShow] = useState(false);
  return (
    <main className="login">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setPending(true);
          setError("");
          try {
            const password = new FormData(e.currentTarget).get("password");
            const r = await fetch("/api/session", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ password }),
            });
            if (!r.ok) throw Error((await r.json()).error);
            location.reload();
          } catch (e) {
            setError(e instanceof Error ? e.message : "No se pudo conectar.");
          } finally {
            setPending(false);
          }
        }}
      >
        <img
          src="/brand/lockup.webp"
          alt="K’antati Solar"
          width="140"
          height="108"
        />
        <p className="eyebrow">ACCESO DEL EQUIPO</p>
        <h1>Acceso al CRM</h1>
        <p>Gestiona las solicitudes de asesoramiento de K’antati Solar.</p>
        {error && (
          <p role="alert" className="error-summary">
            {error}
          </p>
        )}
        <label className="field">
          Contraseña
          <input
            type={show ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            required
            maxLength={200}
          />
        </label>
        <button
          className="text-button"
          type="button"
          onClick={() => setShow(!show)}
        >
          {show ? "Ocultar" : "Mostrar"} contraseña
        </button>
        <button
          className="button primary"
          style={{ width: "100%", marginTop: 20 }}
          disabled={pending}
        >
          {pending ? "Ingresando…" : "Ingresar"} <ArrowUpRight size={18} />
        </button>
        <a className="text-link" href="/">
          Volver al sitio
        </a>
      </form>
    </main>
  );
}
function Drawer({
  lead,
  notes,
  close,
  mutate,
  notice,
}: {
  lead: Lead;
  notes: Note[];
  close: () => void;
  mutate: (method: string, body: unknown) => Promise<boolean>;
  notice: string;
}) {
  const ref = useRef<HTMLDivElement>(null),
    [editing, setEditing] = useState(false),
    [deleting, setDeleting] = useState(false),
    [note, setNote] = useState(""),
    [pending, setPending] = useState(false);
  useDialog(ref, close);
  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        ref={ref}
      >
        <div className="drawer-head">
          <h2 id="detail-title">{lead.name}</h2>
          <button className="icon" onClick={close} aria-label="Cerrar detalle">
            <X />
          </button>
        </div>
        <div className="inline-notice" role="status">
          {notice}
        </div>
        <label className="field">
          Estado de la solicitud
          <select
            value={lead.status}
            disabled={pending}
            onChange={async (e) => {
              setPending(true);
              await mutate("PATCH", { id: lead.id, status: e.target.value });
              setPending(false);
            }}
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <div className="tabs">
          <a className="button secondary" href={"tel:" + lead.phone}>
            Llamar
          </a>
          <a
            className="button secondary"
            href={
              "https://wa.me/" +
              (lead.phone.replace(/\D/g, "").length === 8 ? "591" : "") +
              lead.phone.replace(/\D/g, "")
            }
            target="_blank"
            rel="noopener"
          >
            WhatsApp ↗
          </a>
          {lead.email && (
            <a className="button secondary" href={"mailto:" + lead.email}>
              Correo
            </a>
          )}
        </div>
        {editing ? (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(e.currentTarget));
              setPending(true);
              const ok = await mutate("PATCH", {
                id: lead.id,
                data: { ...f, bill: f.bill ? Number(f.bill) : null },
              });
              setPending(false);
              if (ok) setEditing(false);
            }}
          >
            {[
              ["name", "Nombre completo"],
              ["phone", "Teléfono"],
              ["zone", "Zona"],
              ["email", "Correo"],
              ["bill", "Factura mensual (Bs)"],
            ].map(([key, label]) => (
              <label className="field" key={key}>
                {label}
                <input
                  name={key}
                  defaultValue={String(lead[key as keyof Lead] ?? "")}
                  type={
                    key === "bill"
                      ? "number"
                      : key === "email"
                        ? "email"
                        : "text"
                  }
                  required={["name", "phone", "zone"].includes(key)}
                />
              </label>
            ))}
            <label className="field">
              Canal
              <select name="channel" defaultValue={lead.channel}>
                <option>WhatsApp</option>
                <option>Llamada</option>
                <option>Correo</option>
              </select>
            </label>
            <label className="field">
              Comentarios
              <textarea
                name="comments"
                defaultValue={lead.comments}
                maxLength={2000}
              />
            </label>
            <button className="button primary" disabled={pending}>
              Guardar cambios
            </button>
            <button
              className="button secondary"
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancelar
            </button>
          </form>
        ) : (
          <>
            <dl>
              {[
                ["Teléfono", lead.phone],
                ["Correo", lead.email || "—"],
                ["Zona", lead.zone],
                [
                  "Factura aprox.",
                  lead.bill === null ? "—" : "Bs " + lead.bill,
                ],
                ["Canal", lead.channel],
                ["Recibido", new Date(lead.created_at).toLocaleString("es-BO")],
                [
                  "Consentimiento",
                  new Date(lead.consent_at).toLocaleString("es-BO"),
                ],
              ].map(([k, v]) => (
                <div style={{ display: "contents" }} key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <h4>Comentarios del cliente</h4>
            <p style={{ whiteSpace: "pre-wrap" }}>
              {lead.comments || "Sin comentarios."}
            </p>
            <button
              className="button secondary"
              onClick={() => setEditing(true)}
            >
              Editar datos
            </button>
          </>
        )}
        <div className="notes">
          <h4>Notas internas</h4>
          {notes.map((n) => (
            <div className="note" key={n.id}>
              <small>{new Date(n.created_at).toLocaleString("es-BO")}</small>
              <p>{n.body}</p>
            </div>
          ))}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setPending(true);
              if (await mutate("PATCH", { id: lead.id, note })) setNote("");
              setPending(false);
            }}
          >
            <label className="field">
              Agregar nota
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={2000}
                rows={3}
                required
              />
            </label>
            <button className="button secondary" disabled={pending}>
              Guardar nota
            </button>
          </form>
        </div>
        <button className="button danger" onClick={() => setDeleting(true)}>
          Eliminar solicitud
        </button>
        {deleting && (
          <DeleteDialog
            name={lead.name}
            close={() => setDeleting(false)}
            remove={async () => {
              if (await mutate("DELETE", { id: lead.id })) close();
            }}
          />
        )}
      </div>
    </div>
  );
}
function DeleteDialog({
  name,
  close,
  remove,
}: {
  name: string;
  close: () => void;
  remove: () => Promise<void>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, close);
  return (
    <div className="dialog">
      <div
        ref={ref}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <h3 id="delete-title">¿Eliminar la solicitud de {name}?</h3>
        <p>
          Se borrarán sus datos y sus notas. Esta acción no se puede deshacer.
        </p>
        <div className="actions">
          <button className="button secondary" onClick={close}>
            Cancelar
          </button>
          <button className="button danger" onClick={remove}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
export function Admin() {
  const [leads, setLeads] = useState<Lead[]>([]),
    [notes, setNotes] = useState<Note[]>([]),
    [query, setQuery] = useState(""),
    [filter, setFilter] = useState(""),
    [selected, setSelected] = useState(""),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true),
    [toast, setToast] = useState("");
  async function load() {
    try {
      const r = await fetch("/api/admin/leads", { cache: "no-store" });
      if (r.status === 401) {
        location.reload();
        return;
      }
      if (!r.ok) throw Error("No pudimos cargar las solicitudes.");
      const data = await r.json();
      setLeads(data.leads);
      setNotes(data.notes);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error de conexión.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);
  async function mutate(method: string, body: unknown) {
    try {
      const r = await fetch("/api/admin/leads", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) throw Error((await r.json()).error);
      await load();
      setToast(
        method === "DELETE" ? "Solicitud eliminada." : "Cambios guardados.",
      );
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo guardar.");
      return false;
    }
  }
  const rows = leads.filter(
    (l) =>
      (!filter || l.status === filter) &&
      (l.name + " " + l.phone + " " + l.email)
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const lead = leads.find((l) => l.id === selected);
  return (
    <main className="crm">
      <header className="crm-header">
        <a href="/">
          <img
            className="wordmark"
            src="/brand/wordmark.webp"
            alt="K’antati Solar"
            width="180"
            height="27"
          />
        </a>
        <h1>Solicitudes</h1>
        <details className="mobile-admin-menu">
          <summary>Menú</summary>
          <div>
            <a
              href={
                "/api/admin/export?q=" +
                encodeURIComponent(query) +
                "&status=" +
                encodeURIComponent(filter)
              }
            >
              Exportar CSV ({rows.length})
            </a>
            <button
              onClick={async () => {
                await fetch("/api/session", { method: "DELETE" });
                location.reload();
              }}
            >
              Cerrar sesión
            </button>
          </div>
        </details>
        <button
          className="button secondary"
          onClick={async () => {
            await fetch("/api/session", { method: "DELETE" });
            location.reload();
          }}
        >
          <LogOut size={16} />
          Cerrar sesión
        </button>
      </header>
      <p className="eyebrow">K’ANTATI SOLAR · ESPACIO DEL EQUIPO</p>
      <div className="metrics">
        {[
          ["Total", leads.length],
          ...statuses.map((s) => [
            s,
            leads.filter((l) => l.status === s).length,
          ]),
          [
            "Últimos 7 días",
            leads.filter(
              (l) => Date.now() - Date.parse(l.created_at) < 7 * 86400000,
            ).length,
          ],
        ].map(([s, n]) => (
          <div key={s}>
            <small>{s}</small>
            <strong>{n}</strong>
          </div>
        ))}
      </div>
      {error && (
        <div role="alert" className="error-summary">
          {error}
          <button className="text-button" onClick={load}>
            Reintentar
          </button>
        </div>
      )}
      <div className="crm-tools">
        <label className="field" style={{ flex: 1, margin: 0 }}>
          Buscar solicitudes
          <input
            placeholder="Nombre, teléfono o correo"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
          />
        </label>
        <div className="tabs" aria-label="Filtrar estado">
          {["", ...statuses].map((s) => (
            <button
              key={s}
              aria-pressed={filter === s}
              onClick={() => setFilter(s)}
            >
              {s || "Todos"} (
              {s ? leads.filter((l) => l.status === s).length : leads.length})
            </button>
          ))}
        </div>
        <label className="mobile-crm-filter">
          <span className="sr-only">Filtrar estado</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {["", ...statuses].map((s) => (
              <option key={s} value={s}>
                {s || "Todos"} (
                {s ? leads.filter((l) => l.status === s).length : leads.length})
              </option>
            ))}
          </select>
        </label>
        <a
          className="button secondary"
          href={
            "/api/admin/export?q=" +
            encodeURIComponent(query) +
            "&status=" +
            encodeURIComponent(filter)
          }
        >
          <Download size={16} />
          Exportar CSV ({rows.length})
        </a>
      </div>
      <p>
        <small>
          Mostrando {rows.length} de {leads.length} solicitudes
        </small>
      </p>
      {loading ? (
        <p role="status">Cargando solicitudes…</p>
      ) : rows.length ? (
        <table>
          <thead>
            <tr>
              {[
                "Nombre",
                "Teléfono",
                "Zona",
                "Factura (Bs)",
                "Canal",
                "Recibido",
                "Estado",
              ].map((s) => (
                <th key={s}>{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id}>
                <td>
                  <button onClick={() => setSelected(l.id)}>{l.name}</button>
                  <small>{l.email}</small>
                </td>
                <td>{l.phone}</td>
                <td>{l.zone}</td>
                <td>{l.bill ?? "—"}</td>
                <td>{l.channel}</td>
                <td title={new Date(l.created_at).toLocaleString("es-BO")}>
                  {new Date(l.created_at).toLocaleTimeString("es-BO", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  <small>
                    {new Date(l.created_at).toLocaleDateString("es-BO")}
                  </small>
                </td>
                <td>
                  <span className="badge" data-status={l.status}>
                    {l.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={{ padding: "48px 0" }}>
          <h3>
            {leads.length
              ? "No encontramos solicitudes."
              : "Aún no hay solicitudes."}
          </h3>
          <p>
            {leads.length
              ? "Prueba con otra búsqueda o estado."
              : "Cuando alguien complete el formulario, aparecerá aquí."}
          </p>
        </div>
      )}
      {lead && (
        <Drawer
          key={lead.id}
          lead={lead}
          notes={notes.filter((n) => n.lead_id === lead.id)}
          close={() => setSelected("")}
          mutate={mutate}
          notice={toast}
        />
      )}
      <div role="status" aria-live="polite">
        {toast && !lead && <div className="inline-notice">{toast}</div>}
      </div>
    </main>
  );
}
