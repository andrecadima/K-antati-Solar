import { CxHeader, SunArc } from "./cinematic-nav";
import { InstallationStory, TechnologyModule } from "./cinematic-interactive";
import { BrandFirma, BrandLockup } from "./cinematic-brand";
import { LeadForm } from "./lead-form";
import { cinematicAssets, services } from "@/lib/cinematic-content";
import { cutNote } from "@/lib/content";
export function HeroImage() {
  return (
    <picture className="cx-hero-image">
      <source media="(max-width:767px)" srcSet={cinematicAssets.heroMobile} />
      <source type="image/avif" srcSet={cinematicAssets.heroAvif} />
      <img
        src={cinematicAssets.hero}
        alt="Representación ilustrativa de una vivienda de dos plantas con la primera luz de la mañana"
        width="2560"
        height="1440"
        fetchPriority="high"
      />
    </picture>
  );
}
export default function CinematicHome() {
  return (
    <div className="cx">
      <a className="cx-skip" href="#contenido">
        Ir al contenido
      </a>
      <CxHeader />
      <main id="contenido">
        <section className="cx-hero" id="inicio">
          <HeroImage />
          <div className="cx-hero-scrim" />
          <div className="cx-hero-copy cx-wrap">
            <p className="cx-label">COCHABAMBA · ENERGÍA SOLAR RESIDENCIAL</p>
            <h1>El futuro de tu hogar comienza con el sol.</h1>
            <p className="cx-lead">
              Soluciones de energía solar para viviendas en Cochabamba.
            </p>
            <a className="cx-button" href="#contacto">
              Solicitar asesoramiento <span aria-hidden>↗</span>
            </a>
          </div>
          <div className="cx-hero-bottom cx-wrap">
            <a href="#tecnologia" className="cx-label cx-scroll-cue">
              <span aria-hidden />
              DESLIZA
            </a>
            <div>
              <SunArc value={0} />
              <span className="cx-label">01 / 06</span>
              <small>{cinematicAssets.caption}</small>
            </div>
          </div>
        </section>
        <section className="cx-section cx-technology cx-wrap" id="tecnologia">
          <p className="cx-label">02 — TECNOLOGÍA</p>
          <TechnologyModule />
          <p className="cx-system-strip">
            <span>Módulos</span>
            <span aria-hidden>→</span>
            <span>Protecciones</span>
            <span aria-hidden>→</span>
            <span>Inversor</span>
            <span aria-hidden>→</span>
            <span>Tablero de tu casa</span>
          </p>
        </section>
        <section className="cx-install" id="instalacion">
          <div className="cx-section cx-wrap cx-install-intro">
            <p className="cx-label">03 — INSTALACIÓN</p>
            <div>
              <h2>Así llega la energía solar a tu techo.</h2>
              <p className="cx-lead">
                Seis momentos de una instalación, de la casa como está hoy al
                sistema en marcha.
              </p>
              <a className="cx-text-link" href="#servicios">
                Saltar instalación ↓
              </a>
              <small>
                Representación ilustrativa. Cada etapa la realiza personal
                técnico.
              </small>
            </div>
          </div>
          <InstallationStory />
          <div className="cx-install-cta cx-wrap">
            <p>¿Quieres saber qué necesita tu casa?</p>
            <a href="#contacto" className="cx-button">
              Solicitar asesoramiento <span aria-hidden>↗</span>
            </a>
          </div>
        </section>
        <section className="cx-section cx-services cx-wrap" id="servicios">
          <p className="cx-label">04 — SERVICIOS</p>
          <div className="cx-services-grid">
            <figure>
              <img
                src={cinematicAssets.services}
                width="1200"
                height="1500"
                loading="lazy"
                alt="Representación ilustrativa de la zona de montaje en el techo de una vivienda"
              />
              <figcaption>{cinematicAssets.caption}</figcaption>
            </figure>
            <div>
              <h2>Un solo equipo, de la evaluación al soporte.</h2>
              <div className="cx-service-list">
                {services.map(([verb, text], i) => (
                  <div key={verb}>
                    <span className="cx-label">0{i + 1}</span>
                    <h3>{verb}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="cx-offer">
            <h3>
              Equipos y servicio,
              <br />
              en una sola propuesta.
            </h3>
            <div>
              <p className="cx-label">K’ANTATI SOLAR SOURCE</p>
              <h4>Equipos</h4>
              <p>
                Módulos fotovoltaicos · Inversores · Estructuras de soporte ·
                Cableado y protecciones · Baterías, cuando tu caso lo justifica.
              </p>
            </div>
            <div>
              <p className="cx-label">K’ANTATI SOLAR SERVICES</p>
              <h4>Servicio</h4>
              <p>
                Asesoramiento y evaluación técnica · Diseño y dimensionamiento ·
                Transporte e instalación · Pruebas y puesta en marcha ·
                Mantenimiento y soporte.
              </p>
            </div>
          </div>
          <p className="cx-note cx-cut-note">{cutNote}</p>
        </section>
        <section className="cx-about" id="nosotros">
          <div className="cx-wrap cx-section">
            <p className="cx-label">05 — NOSOTROS</p>
            <h2>Energía solar pensada para las casas de Cochabamba.</h2>
            <div className="cx-about-grid">
              <div className="cx-cartela">
                <div className="cx-cartela-brand">
                  <BrandLockup id="about-brand" />
                </div>
                <dl>
                  <div>
                    <dt>Especialidad</dt>
                    <dd>Energía solar residencial</dd>
                  </div>
                  <div>
                    <dt>Lugar</dt>
                    <dd>
                      Cochabamba
                      <br />
                      Bolivia
                    </dd>
                  </div>
                  <div>
                    <dt>Lámina</dt>
                    <dd>05 / 06</dd>
                  </div>
                </dl>
              </div>
              <div className="cx-about-copy">
                <p>
                  Somos K’antati Solar. Unimos equipos fotovoltaicos y
                  acompañamiento técnico para viviendas unifamiliares de hasta
                  dos plantas.
                </p>
                <p>
                  Nuestro trabajo empieza entendiendo tu hogar: evaluamos
                  primero y proponemos después.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="cx-contact" id="contacto">
          <div className="cx-section cx-wrap">
            <p className="cx-label">06 — CONTACTO</p>
            <div className="cx-contact-grid">
              <div>
                <h2>Tu hogar puede dar el siguiente paso.</h2>
                <p className="cx-lead">
                  Déjanos tus datos y te contactamos para coordinar el
                  asesoramiento y la evaluación de tu vivienda.
                </p>
                <ol>
                  {[
                    "Recibimos tu solicitud.",
                    "Te contactamos por el canal que prefieras.",
                    "Coordinamos la evaluación de tu techo y tu consumo.",
                  ].map((s, i) => (
                    <li key={s}>
                      <span className="cx-label">0{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <p className="cx-note">
                  Atendemos viviendas unifamiliares de hasta dos plantas en
                  Cochabamba.
                </p>
              </div>
              <div className="cx-form-panel">
                <LeadForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="cx-footer cx-wrap">
        <div>
          <a href="#inicio" aria-label="K’antati Solar, volver al inicio">
            <BrandFirma id="footer-brand" labelled={false} />
          </a>
          <p>Energía solar residencial en Cochabamba.</p>
        </div>
        <nav aria-label="Enlaces del pie">
          <a href="/privacidad">Privacidad</a>
          <a href="/presentacion">Modo presentación ↗</a>
        </nav>
        <small>© 2026 K’antati Solar</small>
      </footer>
    </div>
  );
}
