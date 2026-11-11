# K’antati Solar — Dirección creativa

Propietario: Claude Code (dirección creativa UI/UX). Implementa: Codex.
Versión 1.0 — 11 noviembre 2026. Tokens y componentes en `docs/design-system.md`.

---

## 0. Evidencia de inspección y estado del agente

- **Modelo y esfuerzo verificables**: proceso `claude --model claude-opus-5-5 --effort xhigh` (argumentos de lanzamiento del proceso padre). Claude Code 2.1.322. El contexto de sistema también identifica el modelo como Opus 5.5 (`claude-opus-5-5`). Sin discrepancia con lo pedido. Nota: `~/.claude/settings.json` contiene `"model": "opus"` y varios `effortLevel`, pero los flags de lanzamiento tienen prioridad.
- **Documentos leídos**: `business-requirements.md`, `source-traceability.md`, `architecture.md`, `agent-delegation.md`.
- **Fuente**: `/tmp/kantati-source.txt` (texto normalizado del PDF privado), pp. 8–9, 12–13, 21–22, 39–58, 69–79. No se copió nada del PDF a `public/`.
- **Logo**: inspeccionado visualmente y por píxel. Es un JPEG de 1024×1024 sin alfa y con fondo blanco, aunque tenga extensión .png; los colores y recortes exactos están en design-system §2. Este hallazgo condiciona el diseño (sello blanco / `multiply`).
- **Paquetes verificados en npm** (11/11/2026): `@fontsource-variable/fraunces` 5.3.0, `@fontsource-variable/instrument-sans` 5.3.0, `@fontsource/ibm-plex-mono` 5.3.0 (OFL-1.1); `three` 0.187.0, `@react-three/fiber` 9.8.2, `@react-three/drei` 10.7.9, `maath` 0.10.8 (MIT). Pesos de woff2 medidos en los tarballs.

---

## 1. Concepto elegido: «Amanecer en el valle»

**Idea.** El sitio funciona como una lámina técnica de arquitectura iluminada por la luz del amanecer cochabambino. La calidez (papel, terracota, ladrillo visto, jacarandá, titulares editoriales) habla de hogar. La precisión (anotaciones con líneas guía, numeración de láminas, diagrama de trayectoria solar) habla de ingeniería y confianza. El protagonista es una **maqueta 3D** de una casa de dos plantas en la que la persona ve llegar la energía solar etapa por etapa, mientras **el sol cruza el cielo** de la mañana (evaluación) al atardecer (soporte).

**Por qué funciona para K’antati.**
- Recoge literalmente el logo: el sol naranja-amarillo es la luz de la escena y el panel azul es el módulo. El degradado del logotipo es el único degradado del sistema.
- Responde a las barreras que identifica la fuente (p. 9): dudas sobre el rendimiento → explicación honesta de «nominal»; miedo a la perforación y el montaje del techo → se ve el montaje sin ocultarlo; falta de auxilio técnico → la etapa 8 es el soporte.
- La maqueta, en lugar de un fotorrealismo total, es factible de forma procedural, no promete un proyecto real y se ve premium. El módulo es el único objeto con tratamiento casi fotográfico.

**Tres firmas** (detalle en design-system §9.1): arco solar, celda y anotación técnica. Se usan con moderación.

**Alternativas descartadas.**
1. Hero oscuro a sangre con neones «tech»: genérico, choca con el logo JPEG y no transmite hogar.
2. Plantilla «eco» verde con hojas: no es la marca (naranja, amarillo y azul) y es un cliché.
3. Landing SaaS en bento o rejilla de tarjetas: el brief la prohíbe y no transmite oficio.

---

## 2. Voz, copy y reglas editoriales

- **Español de Bolivia, tuteo** («tu casa», «cuéntanos»). Sin voseo. Frases cortas en voz activa. Vocabulario local: *techo, losa, factura de luz, tablero eléctrico, celular, zona o barrio, Bs*.
- La jerga se explica la primera vez: *kWp* = «kilovatio pico: potencia nominal medida en condiciones estándar de prueba».
- Números en formato `es-BO`: «2,88 kWp», «720 W», «Bs 350».
- Marcas: «K’antati Solar», «K’antati Solar Source» (equipos), «K’antati Solar Services» (servicio). Bluesun solo se nombra como **fabricante de referencia**, nunca con su logo.
- **Toda cifra técnica ilustrativa** lleva el chip `REF.` o la frase «referencia ilustrativa; se define en la evaluación».
- **Lista de exclusión** (QA: buscar en el texto renderizado, debe dar cero resultados): `garantía`, `garantizamos`, `garantizado`, `ahorra`/`ahorro de` con cifra, `%`, `gratis`, `precio`, `desde Bs`, `cotización inmediata`, `años de experiencia`, `nuestros clientes`, `instalaciones realizadas`, `certificad`, `líder`, `únicos`, `el mejor`, `sin cortes`, `respaldo garantizado`, `24 h`, `S.R.L.`, teléfonos, direcciones o correos de la empresa.
- Única excepción controlada: la nota sobre cortes (§4.3), que es una limitación y no una promesa.

---

## 3. Arquitectura de página y ritmo

Ruta `/` (una página con anclas) en este orden fijo, que sigue el recorrido de negocio:

| # | Ancla | Sección | Superficie | Medio visual |
|---|---|---|---|---|
| — | `#inicio` | Inicio (hero) | `paper-50` | Ventana 3D (casa terminada) |
| 01 | `#beneficios` | Beneficios | `paper-50` | Lista editorial + gráfico del día |
| 02 | `#tecnologia` | Tecnología | **noche** (`night-900`) | Módulo 3D + diagrama del sistema |
| 03 | `#instalacion` | Instalación interactiva | `paper-100` | Canvas fijo + 8 etapas |
| 04 | `#soluciones` | Soluciones | `paper-50` + díptico claro/noche | Díptico + tabs de modalidades |
| 05 | `#nosotros` | Nosotros | `paper-50` | Declaración + regla de calidad |
| 06 | `#contacto` | Contacto | `paper-100` | Formulario |
| — | — | Pie | `paper-100` con filete | Logo apilado (`multiply`) |

Otras rutas: `/privacidad`, `/presentacion`, `/admin`, 404.

**Recorrido narrativo de la escena 3D**: Inicio (resultado: casa con sistema) → Tecnología (**producto**) → Instalación (**contexto residencial** → evaluación → dimensionamiento → suministro → **anclajes/rieles** → **4 módulos** → **conexión** → **puesta en marcha** → soporte) → **conversión** (CTA al final de Instalación y en Contacto).

**Transición a la noche**: el borde superior de Tecnología es la silueta de una serranía (SVG relleno `night-900`, 48–96 px de alto). El papel «se convierte» en el horizonte del valle. Se usa una sola vez.

---

## 4. Secciones: composición y copy final

Medidas de referencia: escritorio 1440×900 y móvil 390×844. Columnas según design-system §5.3.

### 4.1 Cabecera
Ver design-system §9.4. Navegación: **Beneficios · Tecnología · Instalación · Soluciones · Nosotros · Contacto**. El logo enlaza a `#inicio`. CTA: **Solicitar asesoramiento**.

### 4.2 Inicio (hero)

**Escritorio.** Alto `clamp(640px, calc(100svh - var(--header-h)), 920px)`.
- **Columna de texto** (columnas 1–5, centrada en vertical, sobre papel):
  - Etiqueta: `ENERGÍA SOLAR RESIDENCIAL · COCHABAMBA`
  - H1 (`display`, 4 líneas como máximo): **«Que el sol de Cochabamba trabaje para tu casa.»** Bajo «tu casa» va un trazo curvo de 6 px con el degradado de marca (SVG, `aria-hidden`), como un arco solar caído.
  - Entradilla (`lead`, 52ch): «Equipos fotovoltaicos y servicio completo para viviendas de hasta dos plantas: evaluamos tu techo y tu consumo, instalamos, ponemos en marcha y te acompañamos después.»
  - CTAs: primario `lg` **Solicitar asesoramiento** → `#contacto`; terciario **Ver cómo se instala ↓** → `#instalacion`.
  - **Ficha** (3 líneas en `label` mono con viñeta de celda, separadas por filetes): `VIVIENDAS DE HASTA 2 PLANTAS` · `EQUIPOS + INSTALACIÓN + SOPORTE` · `ATENCIÓN EN COCHABAMBA`.
- **Ventana 3D** (de la columna 6 hasta el borde derecho del viewport, sangrado): 24 px bajo la cabecera hasta el pie del hero, esquinas izquierdas con `--radius-xl`. Muestra la casa terminada a media mañana con el cielo en degradado. Elementos superpuestos:
  - Una anotación anclada al conjunto de módulos: `REF.` «4 módulos × 720 W = 2,88 kWp nominales» y, en una segunda línea, en `caption`: «Ilustrativo · se define en la evaluación».
  - Abajo a la derecha, el control **«Mueve el sol»** (range: Mañana ↔ Tarde) sobre una placa `paper-50` al 92 %.
  - Abajo a la izquierda, el botón de icono «Pausar animación» (la deriva de cámara dura más de 5 s).
- **Arco solar decorativo**: nace detrás de la ficha, cruza el borde de la ventana y termina en el punto solar, alineado de forma aproximada con la dirección del sol de la escena. `pointer-events: none`.
- **Carga**: primero se pinta el póster con el mismo encuadre. Cuando el canvas renderiza su primer fotograma, fundido de 300 ms. Al cargar, el sol «sube» 2° en 1,6 s (sin animación con movimiento reducido).

**Móvil.** Cabecera de 60 px, padding superior de 24.
- Etiqueta → H1 (44 px, ≤ 5 líneas) → entradilla (≤ 5 líneas) → CTA primario a todo el ancho → enlace terciario.
- Ventana 3D a sangre completa, `aspect-ratio: 4/5`, radio de 24 px en las esquinas superiores. Anotación reducida a un chip: `REF. 4 × 720 W · 2,88 kWp`. El control «Mueve el sol» va debajo de la ventana, a todo el ancho.
- Ficha apilada bajo la ventana.
- Criterio: el CTA primario queda completo sobre el pliegue a 390×844.

### 4.3 Beneficios — Lámina 01

**Escritorio.** Dos columnas.
- **Izquierda** (columnas 1–4, `position: sticky; top: calc(var(--header-h) + 48px)`):
  - `LÁMINA 01 · BENEFICIOS`
  - H2: **«Lo que cambia cuando tu casa produce parte de su energía.»**
  - Texto: «Cada vivienda es distinta. Estos beneficios dependen de tu consumo, de tu techo y del sistema que diseñemos para ti.»
  - **Nota honesta**, título «Sobre los cortes de luz»: «Un sistema conectado a la red y sin baterías no está pensado para darte energía durante un corte. Si eso es importante para ti, lo evaluamos y te explicamos las opciones con almacenamiento.»
- **Derecha** (columnas 6–12): **lista editorial** de 4 filas, sin tarjetas. Cada fila es una rejilla `[88px | 1fr]` con número mono `01` + glifo de celda a la izquierda, H3 + párrafo (52ch) a la derecha, filete superior `line` y padding vertical de 40 px.
  1. **Produces parte de tu electricidad.** «Durante las horas de sol, los módulos generan energía que tu casa usa directamente. Así tomas menos electricidad de la red.» Esta fila incluye el **gráfico del día**: SVG de 100 %×160 px con la silueta de una casa, un arco solar con marcas `AMANECER · MEDIODÍA · ATARDECER` y una curva de producción **sin ejes numéricos** que sube y baja con el sol. Pie: «La producción sigue a la luz del día y cambia con el clima y la estación.»
  2. **Un sistema a la medida de tu casa.** «No partimos de un kit genérico: dimensionamos según tu consumo, el espacio disponible, la orientación y las sombras de tu techo.»
  3. **Un solo equipo, de principio a fin.** «Equipos, transporte, instalación, puesta en marcha y mantenimiento con las mismas personas. Un solo interlocutor durante todo el proceso.»
  4. **Energía renovable desde tu techo.** «Aprovechas la radiación solar, una fuente renovable, en el mismo lugar donde la consumes.»

**Móvil.** Columna única, sin sticky. Orden: encabezado → 4 filas (número arriba del título) → nota honesta al final. El gráfico del día ocupa todo el ancho de la columna.

### 4.4 Tecnología — Lámina 02 (superficie noche)

**Escritorio.**
- Borde superior: silueta de la serranía.
- **Izquierda** (columnas 1–5):
  - `LÁMINA 02 · TECNOLOGÍA · K’ANTATI SOLAR SOURCE`
  - H2: **«Un módulo con dos caras.»**
  - Entradilla: «Como referencia trabajamos con módulos Bluesun N‑Type bifaciales de 720 W de potencia nominal. Esto es lo que significa cada parte.»
  - **Lista de anatomía**: 4 botones (`aria-pressed`) con número en círculo de 28 px (borde `sun-400`), título `h4` y texto `small` `mist-300`. Al activar uno se resalta su punto 3D y la cámara se mueve. En escritorio, el elemento activo también se selecciona al pasar por el centro del viewport.
    1. **Celdas tipo N** — «Celdas de silicio que transforman la luz del sol en electricidad de corriente continua.»
    2. **Cara posterior bifacial** — «El módulo también puede captar luz reflejada por su cara posterior. Cuánto aporta depende de la instalación y de la superficie que lo rodea.»
    3. **720 W nominales** — «Es la potencia del módulo medida en condiciones estándar de prueba. No es lo que produce a toda hora: la producción real cambia con la luz, la temperatura y la orientación.»
    4. **Caja de conexiones** — «Por aquí sale la energía del módulo hacia el resto del sistema.»
  - **Ficha de referencia** (`dl` con `dt` en `label` mono `mist-400` y `dd` en `data` `paper-50`, filetes de noche):
    - Fabricante de referencia: Bluesun
    - Tecnología: N‑Type bifacial
    - Potencia nominal por módulo: 720 W
    - Configuración de referencia: 4 módulos · 2,88 kWp nominales
    - Dimensiones y demás especificaciones: se confirman con la ficha técnica del modelo exacto.
    - Nota en `caption`: «Referencia ilustrativa. El modelo, la cantidad de módulos y los demás equipos se definen después de evaluar tu vivienda.»
- **Derecha** (columnas 6–12, sangrado): canvas del módulo, 640 px de alto, fondo transparente sobre noche con un halo radial `sun-400` al 8 % detrás del módulo. Debajo, un control segmentado **Cara frontal | Cara posterior**. Los puntos 1–4 son números HTML anclados a la escena.
- **Diagrama «El sistema completo»** (ancho completo debajo, H3 **«Un módulo es solo una parte.»**): SVG horizontal **Módulos → Protecciones → Inversor → Protecciones → Tablero de tu casa**, con dos ramales discontinuos desde el tablero: **Red** y **Baterías (opcional)**. Etiquetas:
  - Módulos: «Generan corriente continua.»
  - Protecciones: «Resguardan la instalación y permiten desconectarla de forma segura.»
  - Inversor: «Convierte la energía en corriente alterna, la que usan tus equipos.»
  - Tablero: «La energía solar se integra a la instalación eléctrica de tu casa.»
  - Baterías: «Solo cuando tu caso lo justifica.»
  - Pie: «Estructura de soporte y cableado completan el sistema.»
  - La línea se dibuja al entrar en vista. El tramo DC va en `sun-400` y el AC en `cell-400`.

**Móvil.** H2 → entradilla → canvas cuadrado a sangre → control segmentado → anatomía (botones apilados) → ficha → diagrama **vertical** (de arriba abajo). En el nivel C, los pósters frontal y posterior se alternan con el control segmentado.

### 4.5 Instalación interactiva — Lámina 03

**Encabezado** (columnas 1–7):
- `LÁMINA 03 · INSTALACIÓN · K’ANTATI SOLAR SERVICES`
- H2: **«Así llevamos la energía solar a tu casa.»**
- Texto: «Ocho etapas, de la primera conversación al soporte posterior. Te las mostramos para que sepas qué esperar.»
- Chip informativo (icono `info` + `caption`): «Contenido educativo. Cada etapa la realiza personal técnico; no es una guía para instalar por cuenta propia.»
- Enlace terciario: **Saltar la guía de instalación** → `#soluciones`.

**Escritorio.**
- Columna de pasos (columnas 1–4): 8 bloques `article` con `id="etapa-1…8"` y `min-height: 72svh`, texto centrado en vertical. Cada bloque tiene `label` «ETAPA 04 / 08», icono de 28 px, H3, párrafo (44ch) y una línea `caption` de «Qué verás».
- **Canvas fijo** (columnas 5–12, sangrado derecho): `position: sticky; top: calc(var(--header-h) + 16px); height: calc(100svh - var(--header-h) - 32px)`, esquinas izquierdas con `--radius-xl`. Encima: HUD (arco solar con 8 marcas, arriba a la izquierda), navegador de etapas (arriba a la derecha) y barra de controles (abajo a la derecha). Ver design-system §9.8.
- Los pasos inactivos se muestran en `--k-fg-2` (no se baja la opacidad del texto).

**Móvil.**
- Canvas fijo arriba: `position: sticky; top: var(--header-h); height: 46svh`, a sangre, radio de 20 px abajo. HUD compacto «04/08» + arco de 120 px. Controles: Anterior y Siguiente con icono y texto oculto visualmente, más Pausar.
- Los pasos se desplazan debajo con `min-height: 62svh` y fondo `paper-100` para que el texto nunca quede sobre el canvas.

**Las ocho etapas (copy final)**:

| # | Etiqueta | H3 | Texto | «Qué verás» (escena) |
|---|---|---|---|---|
| 1 | Evaluación | **Conocemos tu consumo y tu techo** | «Revisamos tus facturas de luz y visitamos tu vivienda para ver el espacio disponible, la estructura, la orientación, la inclinación y las sombras. Si el techo no es adecuado, adaptamos la propuesta.» | La casa al amanecer; flecha norte, trayectoria solar y zonas de sombra marcadas en la losa |
| 2 | Dimensionamiento | **Diseñamos tu sistema** | «Calculamos la potencia necesaria, cuántos módulos instalar y qué inversor, protecciones, cableado y estructura son compatibles. También definimos dónde va cada módulo.» | Módulos «fantasma» en azul translúcido y `REF. 4 × 720 W = 2,88 kWp nominales` |
| 3 | Suministro y transporte | **Preparamos y llevamos los equipos** | «Verificamos que los equipos correspondan al diseño y estén en buen estado, y los transportamos protegidos hasta tu casa.» | Palé con 4 módulos embalados, caja del inversor y rieles frente al portón |
| 4 | Montaje estructural | **Anclajes y rieles** | «Fijamos los anclajes a la estructura resistente del techo y montamos los rieles que sostendrán los módulos.» | Aparecen los anclajes uno a uno, se levantan los soportes y se deslizan los rieles |
| 5 | Módulos | **Colocamos los módulos** | «Los módulos se aseguran a los rieles con las fijaciones del sistema de montaje. En la configuración de referencia son cuatro.» | Los 4 módulos bajan uno a uno y aparecen las fijaciones |
| 6 | Conexión | **Conexión eléctrica y protecciones** | «Conectamos los módulos, instalamos el cableado, las protecciones, la puesta a tierra y el inversor, y llevamos el sistema al tablero de tu casa.» | El cable se dibuja del conjunto al inversor y al tablero; flujo DC amarillo y AC azul |
| 7 | Pruebas y puesta en marcha | **Probamos antes de encender** | «Verificamos polaridad, tensión, continuidad, puesta a tierra y protecciones. Recién entonces configuramos el inversor, energizamos y comprobamos que todo funcione según la modalidad elegida.» | Lista de 5 comprobaciones que se marcan; el LED del inversor pasa a verde |
| 8 | Soporte | **Te seguimos acompañando** | «Te explicamos cómo funciona tu sistema y seguimos con monitoreo, mantenimiento preventivo y atención a tus consultas.» | Atardecer; ventanas encendidas; etiquetas «Monitoreo» y «Mantenimiento preventivo» |

**Conversión** (bloque 9 tras la etapa 8, la cámara vuelve al encuadre del hero con la luz de la mañana): panel `paper-50` con `--shadow-lift` superpuesto al canvas en escritorio (debajo en móvil):
- H3 **«¿Quieres saber qué necesita tu casa?»**
- Texto: «El primer paso es una evaluación. Cuéntanos sobre tu vivienda y te contactamos.»
- Botón primario **Quiero energía solar en mi hogar** → `#contacto`.

**Sin JS o sin canvas**: lista ordenada de las 8 etapas con su póster (o la ilustración SVG de respaldo), legible en orden.

### 4.6 Soluciones — Lámina 04

**Encabezado**: `LÁMINA 04 · SOLUCIONES` · H2 **«Equipos y servicio en una sola propuesta.»**

**Díptico** (escritorio: dos mitades de 50 % a sangre completa; móvil: apiladas):
- **Mitad izquierda** (`paper-100`): `label` `K’ANTATI SOLAR SOURCE`, H3 **«Equipos»**, texto «Los componentes para generar y aprovechar energía solar en tu casa.» Lista con viñetas de celda: Módulos fotovoltaicos · Inversores · Estructuras de soporte · Cableado y conexiones · Protecciones eléctricas · Baterías, cuando tu caso lo justifica. Dibujo lineal de un módulo y un inversor (SVG) arriba a la derecha.
- **Mitad derecha** (`data-surface="night"`): `label` `K’ANTATI SOLAR SERVICES`, H3 **«Servicio integral»**, texto «El acompañamiento técnico de principio a fin.» Lista: Asesoramiento · Evaluación técnica · Dimensionamiento · Transporte · Instalación · Puesta en marcha · Mantenimiento preventivo · Soporte posventa.
- **Unión**: círculo de 56 px `paper-50` con borde 1,5 px `ink-900` y un «+» en Fraunces, centrado sobre la costura (en móvil, entre las dos mitades). Representa Source + Services.

**Modalidades** (bajo el díptico, contenedor normal):
- H3 **«Tres formas de usar la energía solar»**. Texto: «La modalidad se define en la evaluación, según tu consumo y lo que necesitas.»
- Tabs (design-system §9.7): **Conectado a la red** · **Autoconsumo sin inyección** · **Con baterías**. Cada panel: esquema SVG de 320 px a la izquierda y texto a la derecha (apilados en móvil).
  - Red: «Tu casa usa primero la energía solar y la red cubre el resto. Si corresponde, gestionamos los requisitos de conexión con la distribuidora.»
  - Autoconsumo: «El sistema se configura para que la energía se use dentro de tu casa, sin enviarla a la red.»
  - Baterías: «Se incorporan baterías para guardar energía. Es la opción que hay que evaluar si buscas respaldo durante cortes de luz.»
- Línea final (`small`, icono `messages-square`): «Atención híbrida: consultas y seguimiento por canales digitales; evaluación, instalación y mantenimiento en tu vivienda.»
- CTA secundario: **Solicitar asesoramiento**.

### 4.7 Nosotros — Lámina 05

- `LÁMINA 05 · NOSOTROS`
- **Declaración** (columnas 1–7, en tamaño `h2`, Fraunces 480): **«Una propuesta de energía solar pensada para las casas de Cochabamba.»**
- Texto: «Reunimos los equipos (K’antati Solar Source) y el servicio técnico (K’antati Solar Services) para que adoptar energía solar en casa sea más claro y más seguro.»
- **Valores** (columnas 9–12, `dl`; `dt` en Instrument 600, `dd` en `ink-700`):
  - Accesibilidad — «Explicaciones claras y una propuesta adaptada a tu vivienda y a tu presupuesto.»
  - Confianza — «Te decimos qué puede hacer tu sistema y qué no.»
  - Personalización — «Cada sistema se dimensiona para una vivienda concreta.»
  - Instalación profesional — «Trabajo técnico con verificaciones en cada etapa.»
  - Respaldo posventa — «Seguimiento, mantenimiento preventivo y atención después de la instalación.»
- **Regla de calidad** (ancho completo; H3 **«Cómo cuidamos la calidad»**): una línea horizontal tipo regla con marcas menores cada 24 px y 5 marcas mayores; las etiquetas alternan arriba y abajo para no amontonarse.
  1. Recepción — «Revisamos modelo, estado y documentación de cada equipo.»
  2. Diseño — «Comprobamos que los componentes sean compatibles con tu vivienda.»
  3. Montaje — «Verificamos anclajes, fijaciones y cableado según el diseño.»
  4. Pruebas — «Medimos antes de energizar y corregimos lo que no esté en rango.»
  5. Entrega — «Te entregamos la información de tu sistema y registramos tus observaciones.»
  - En móvil, la regla es vertical a la izquierda con las etiquetas a la derecha.
- Sin fotos de equipo humano, cifras, clientes ni años. El significado del nombre «K’antati» no se publica hasta que el propietario lo confirme.

### 4.8 Contacto — Lámina 06

**Escritorio**: izquierda en columnas 1–5, formulario en 7–12.
- Izquierda:
  - `LÁMINA 06 · CONTACTO`
  - H2 **«Cuéntanos sobre tu casa.»**
  - Entradilla: «Déjanos tus datos y te contactamos para coordinar el asesoramiento y la evaluación de tu vivienda.»
  - **Qué pasa después** (`ol` con números mono): 1 «Recibimos tu solicitud.» 2 «Te contactamos por el canal que prefieras.» 3 «Coordinamos la evaluación de tu techo y tu consumo.»
  - Alcance (`caption` + glifo de celda): «Atendemos viviendas unifamiliares de hasta dos plantas en Cochabamba.»
  - Arco solar grande decorativo detrás, al 30 % de opacidad.
- **Formulario** (superficie `white`, `--radius-lg`, `--shadow-soft`, padding de 40 px; 24 px en móvil):
  - Fieldset **Tus datos**:
    - **Nombre completo** (`autocomplete="name"`).
    - **Teléfono o celular** (`type="tel"`, `inputmode="tel"`). Ayuda: «Con o sin +591. Ej.: 7XXXXXXX». Error: «Revisa el número: debe tener 8 dígitos.»
    - **Zona o barrio**. Ayuda: «Ej.: Queru Queru, Cala Cala, Sarco.» Error: «Indícanos tu zona o barrio.»
  - Fieldset **Si quieres, cuéntanos más (opcional)**:
    - **Correo electrónico** (`type="email"`). Error: «Revisa el formato del correo.»
    - **Monto aproximado de tu factura de luz**, con prefijo «Bs» e `inputmode="numeric"`. Ayuda: «Una factura mensual aproximada. Nos ayuda a preparar la evaluación.»
    - **¿Cómo prefieres que te contactemos?** WhatsApp · Llamada · Correo. Si se elige Correo sin correo: «Para contactarte por correo, escribe tu correo electrónico.»
    - **Comentarios**. Ayuda: «Por ejemplo: si tu techo es de losa o teja, o si te interesa tener respaldo durante cortes.» Máximo 1000 caracteres.
  - **Consentimiento** (obligatorio): «Acepto que K’antati Solar use estos datos para contactarme sobre mi solicitud de asesoramiento. Ver la política de privacidad.» Error: «Necesitamos tu autorización para contactarte.»
  - Botón: **Quiero energía solar en mi hogar**. Microcopy: «Usaremos tus datos solo para responder a tu solicitud.»
  - Errores obligatorios de vacío: «Escribe tu nombre.», «Escribe tu teléfono.»
  - **Error de red**: «No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo; tus datos siguen en el formulario.»
  - **Éxito** (sustituye al formulario): arco solar con el sol que sube en 600 ms (estático con movimiento reducido), H3 **«¡Gracias, {nombre}!»**, texto «Recibimos tu solicitud. Te contactaremos por {WhatsApp | teléfono | correo} para coordinar el asesoramiento.» Botón terciario «Enviar otra solicitud».

**Móvil**: columna única: encabezado → «Qué pasa después» → formulario → alcance. El botón de envío va a todo el ancho.

### 4.9 Pie
Fondo `paper-100` con filete superior.
- Logo apilado de 120 px de ancho con `multiply`.
- «Energía solar para viviendas en Cochabamba.»
- Navegación repetida. Enlaces: **Política de privacidad** · **Modo presentación**. Interruptor **Reducir movimiento** (`role="switch"`).
- Nota en `caption`: «Las referencias técnicas de este sitio son ilustrativas. La configuración final depende de la evaluación de cada vivienda.»
- «© 2026 K’antati Solar».
- Sin dirección, teléfono ni redes.

### 4.10 /privacidad y 404
- **/privacidad**: página editorial con H1 Fraunces, cuerpo de 62ch, índice lateral sticky en ≥ 1080 y la misma cabecera y pie. El contenido legal lo redacta Codex con el propietario, sin afirmaciones de registro.
- **404**: H1 «Esta página no existe.», un arco solar con el sol bajo el horizonte (detalle amable) y el botón «Volver al inicio».

---

## 5. Escena 3D (Three.js + React Three Fiber, procedural, sin archivos externos)

### 5.1 Arquitectura recomendada
- **Opción A (recomendada)**: un solo `<Canvas>` fijo (`position: fixed; inset: 0; pointer-events: none`) con `<View.Port/>` de drei y `<View track={ref}>` en el hero, Tecnología e Instalación. Un único contexto WebGL y geometrías y materiales compartidos. Las interacciones son botones DOM, así que no hace falta raycasting.
- **Opción B (aceptable)**: un canvas por sección, montado solo cuando la sección está en vista y liberado (`dispose`) al salir. **Nunca más de un contexto vivo**.
- `frameloop="demand"` con `invalidate()` durante tweens, deriva y cambios del control solar. No se renderiza fuera de vista ni con la pestaña oculta.
- Estado de escena = **función pura de `(etapa, progresoLocal)`**: los elementos de etapas anteriores ya están puestos, los de la etapa actual se animan y los de etapas posteriores están ocultos. Al volver hacia arriba el estado siempre es correcto.
- Importación diferida del chunk 3D tras el LCP (`requestIdleCallback`), solo en los niveles A y B.

### 5.2 Sistema de coordenadas y maqueta (metros)
+X = este, +Y = arriba, **−Z = norte** (Cochabamba está en el hemisferio sur: **los módulos miran al norte** y el arco solar recorre el cielo norte).

| Elemento | Geometría y posición | Material / color |
|---|---|---|
| Suelo | Plano de 60×60; vereda `z −6,5…−8`; calle `z −8…−15` | Tierra clara `#CDBB9C`, vereda `#D8D2C6`, asfalto `#3A3A3C`, jardín `#8C9A5B` |
| **Volumen principal** (2 plantas) | `x −4,5…4,5`, `z −4…4`, alto 6,0. Losa plana con **parapeto** de 0,9 m y 0,15 de espesor (tope a 6,9) | Revoque crema `#EADCC5`, rugosidad 0,9 |
| Faja de entrepiso | Banda de 0,2 m a y=3,0 que sobresale 0,05 | `#D9CBB3` |
| Volumen de escalera | Prisma de 2,5 m de ancho en el lado oeste de la fachada norte, hasta 6,9 | **Ladrillo visto**: `CanvasTexture` de aparejo 256² (ladrillo `#B5623E` ±6 %, junta `#D9C8B0`) |
| Ventanas | PB: 2 de 2,0×1,4. PA: 3 de 1,4×1,3 + puerta de balcón de 1,0×2,2 | Marcos de aluminio oscuro `#2E2F33`; vidrio `MeshStandardMaterial` `#3D5570`, rugosidad 0,12, metalness 0,6 |
| Balcón | Losa en voladizo de 2,4×1,0 a y=3,0 + baranda de barras finas | Baranda `#2B2B2E` |
| **Garaje anexo** (1 planta) | `x 4,5…8,5`, `z −4…2`, alto 3,0; techo de **teja a media agua** inclinado 15° hacia el sur con alero de 0,4 | Teja: geometría ondulada (perfil senoidal + escalón cada 0,4 m) `#A9532F` ±8 %; portón metálico con nervios horizontales `#5B5F63` |
| Muro frontal | `z −6`, `x −6…9`, 1,2 m de revoque + reja hasta 1,8; portón en `x 5…8` | Revoque `#E3D3BA`, reja `#2B2B2E` |
| **Tanque de agua** | Cilindro r=0,55, h=1,1 sobre base de 0,3, en la esquina SO de la losa `(−3,4, 6,0, 3,0)`, detrás del conjunto (no lo sombrea) | Polietileno negro `#1E1F22`, rugosidad 0,6 |
| **Conjunto de 4 módulos** | En vertical, 1 fila a lo largo de X; cada uno ≈ 1,30×2,38×0,035 (**proporción aproximada, sin cotas visibles**); separación 0,02; ancho total ≈ 5,26; centro `(0, 6,0, 0,6)`; inclinado ~15° mirando al norte; borde bajo a 0,35 sobre la losa | Ver §5.3 |
| Estructura | 3 soportes triangulares de aluminio en `x −2,4 / 0 / 2,4`; 2 rieles a lo largo de X al 25 % y al 75 % del alto del módulo; **6 anclajes** (placa de 0,12² + 2 pernos) | Aluminio `#B9C0C7`, metalness 1, rugosidad 0,35; pernos `#8D9196` |
| Fijaciones | Intermedias y de extremo, cajas de 0,04×0,03×0,05 (instanciadas) | `#3A3D42` |
| Inversor y tablero | En la pared este del garaje (`x 8,52`): protección DC 0,25×0,3×0,1 en `z −3,4`; **inversor** 0,45×0,55×0,18 en `z −2,6`, y=1,5; protección AC en `z −1,9`; **tablero** 0,35×0,45×0,12 en `z −1,3` | Inversor `#E7E9EC` con pantalla `#1B2430` y LED emisivo (gris `#5A5F66` → verde `#2FBF71`, `toneMapped:false`); cajas `#C9CDD2` |
| Cableado | `TubeGeometry` (r=0,015) sobre `CatmullRomCurve3` con puntos `(2,7, 6,4, 1,2)` → `(4,35, 6,95, −3,85)` → `(4,35, 3,15, −3,85)` → `(8,45, 3,1, −3,85)` → `(8,52, 1,9, −3,4)` → inversor → tablero; conducto gris `#8D9196` | Sombreador de flujo en la etapa 6: guiones emisivos que avanzan por la UV, `sun-400` en DC y `cell-400` en AC |
| Jacarandá | Árbol de vereda en `(−5,5, 0, −7,4)`: tronco cilíndrico + 6–8 icosaedros (detalle 1) fusionados, copa de r≈2,5, alto 6 | Copa `#9A88C9` con variación `#7E6DB0`, tronco `#5E4A3A` |
| Molle | Detrás de la casa `(−6, 0, 7)`, copa irregular | `#6E7F4E` |
| Vecindario | 8–16 viviendas instanciadas (cajas de 6–9 m, la mayoría con losa y algunas con teja) a 12–35 m, desaturadas | Tonos papel `#E6DCCB`/`#D9C7AE`, tejas `#B06A4A`; se funden con la niebla |
| Serranías | Anillo de 2–3 crestas a 110–170 m (`ExtrudeGeometry` a partir de una polilínea con ruido), alturas de 12–35 m | Cerca `#9C8F86`, lejos `#B9B3B6`; niebla `FogExp2` (densidad ≈ 0,006) con el color del horizonte |
| Cielo | Esfera de r=400 con sombreador de degradado (cénit → horizonte + halo solar) | Ver §5.5 |

Estilo: **maqueta arquitectónica premium**, con materiales mate, sombras suaves, sin texturas fotográficas y con aristas ligeramente redondeadas (`RoundedBox` donde ayude). Ninguna marca ni logo en los equipos 3D.

### 5.3 Módulo (el objeto más realista)
- Textura procedural en `CanvasTexture` (alto 1024×1880 / medio 512×940 en la escena de la casa, `SRGBColorSpace`, mipmaps, anisotropía 8 o 4): **medias celdas**, 6 columnas × 22 filas (132), separadas por una línea central horizontal. Celda `#0D1F33` con ±3 % de variación, separaciones de 3 px `#1B2C40` y busbars finos `#2A3B50` al 50 % (solo en la versión de 1024).
- Cara frontal: `MeshPhysicalMaterial` con `map` de celdas, rugosidad 0,22, `clearcoat` 1, `clearcoatRoughness` 0,04, `envMapIntensity` 1,4. **Sin `transmission`** (es cara).
- Cara posterior (bifacial): la misma rejilla con celdas `#121A24` y separaciones claras `#D9E1E8`, que simulan vidrio trasero. Caja de conexiones (`RoundedBox` de 0,16×0,12×0,025, `#151515`), 2 cables con conectores cilíndricos y una etiqueta blanca genérica de 0,18×0,10 (solo líneas grises, sin texto).
- Marco: 4 segmentos de 35×30 mm con bisel, aluminio `#B9C0C7`.
- En la escena de Tecnología el módulo está solo: posición de tres cuartos (yaw 0,55 rad, pitch −0,25 rad), cámara en `(0, 0,4, 4,2)` con fov 28. Botón frontal/posterior: rotación de 180° en 900 ms con `--ease-in-out` (corte con movimiento reducido). Puntos: 1 centro de las celdas, 2 cara posterior, 3 etiqueta posterior, 4 caja de conexiones.

### 5.4 Luces y render
- **Sol**: `DirectionalLight` situado en `objetivo + dirSol × 30`, con `dirSol = (sin az·cos el, sin el, −cos az·cos el)` (az desde el norte en sentido horario). Color según la elevación: < 10° `#FF9A5A`, 10–25° `#FFC07A`, 25–45° `#FFE2B8`, > 45° `#FFF4E3`. Intensidad de 1,8 a 3,2 (ajustar).
- **Hemisférica**: cielo = color del cénit, suelo `#B89A74`, 0,5–0,8.
- **Entorno sin archivos**: `<Environment resolution={128|64} frames={1}>` con `<Lightformer>`: rectángulo cálido de 10×2 `#FFD7A0` en el lado del sol, rectángulo cenital de 20×6 `#9CC2E6` y una tira estrecha para el **brillo del vidrio**. Prohibido `preset=` (descarga HDRI de un CDN y rompe el modo sin internet).
- **Sombras**: una sola luz con sombra; `PCFSoftShadowMap`; mapa de 2048 (A) o 1024 (B); cámara ortográfica de ±9 m centrada en la casa; `bias −0.0005`, `normalBias 0.02`. Se actualiza solo cuando cambia el sol (`shadowMap.autoUpdate=false` + `needsUpdate`).
- **Mapeo de tono**: `THREE.NeutralToneMapping` (conserva el naranja y el azul de marca), exposición 1,0, salida sRGB.
- Antialiasing MSAA del canvas. **Sin posprocesado** (ni bloom, ni AO, ni DOF).

### 5.5 Cielo por momento del día
| Momento | Cénit | Horizonte (= niebla) |
|---|---|---|
| Amanecer (el < 10°) | `#3A6595` | `#F7B47A` |
| Mañana (10–35°) | `#3F7DB8` | `#F3D2A8` |
| Mediodía (> 50°) | `#3F86C9` | `#CFE3F2` |
| Atardecer (oeste, < 10°) | `#2A3D66` | `#F28A4B` |
Se interpola de forma continua según la posición solar (hero, control «Mueve el sol» y etapas).

### 5.6 Cámaras y luz por etapa (puntos de partida; Codex ajusta)
fov 30 en escritorio. En móvil vertical: fov 38 y distancia al objetivo ×1,3.

| Plano | Posición | Objetivo | Sol (az°, el°) | Elementos |
|---|---|---|---|---|
| Hero / Conversión | (15, 8,5, −21) | (1,2, 4,2, −0,5) | (70, 14) | Sistema completo, LED verde, sin superposiciones |
| 1 Evaluación | (17, 19, −17) | (0,5, 5, 0,5) | (75, 8) | Losa vacía + tanque; flecha N, arco solar 3D punteado (`Line` de drei), sombras rayadas del parapeto y el tanque |
| 2 Dimensionamiento | (7, 15,5, −10) | (0, 6,2, 0,6) | (65, 24) | 4 módulos fantasma (`cell-400` al 25 % + aristas) y líneas de cota sin números |
| 3 Suministro | (11, 1,8, −15) | (6, 1,0, −7) | (55, 38) | Palé en (6,5, 0, −7,2): 4 cajas planas `#C8A97E`, caja del inversor y haz de rieles |
| 4 Anclajes y rieles | (6,5, 10, −7,5) | (0, 6,3, 0,6) | (40, 50) | Anclajes (escala 0→1, 80 ms entre cada uno), luego soportes y rieles (deslizamiento de 600 ms) |
| 5 Módulos | (8,5, 11, −10,5) | (0, 6,5, 0,6) | (20, 60) | Cada módulo baja 0,6 m en 450 ms, 250 ms entre uno y otro; aparecen las fijaciones |
| 6 Conexión | (17, 6,5, −9) | (6,5, 3,6, −2) | (0, 66) | Cable dibujado (`drawRange`) en 1,4 s y después flujo de guiones; etiquetas «Protecciones», «Inversor», «Tablero» |
| 7 Puesta en marcha | (14,5, 2,4, −4,5) | (8,5, 1,6, −2,2) | (330, 58) | Lista HTML: Polaridad · Tensión · Continuidad · Puesta a tierra · Protecciones (300 ms entre cada una); al final, LED verde |
| 8 Soporte | (−13, 8, −19) | (0,5, 4, 0) | (285, 5) | Atardecer; ventanas emisivas `#FFC27A`; etiquetas «Monitoreo» y «Mantenimiento preventivo» |

- **Movimiento de cámara**: amortiguación hacia el keyframe con `maath/easing.damp3` (`smoothTime ≈ 0,35`, equivalente a `--dur-camera`) en posición y objetivo. Es interrumpible y nunca salta. Con movimiento reducido se asignan los valores directamente.
- **Hero**: deriva de «respiración» (±0,25 m en posición, ±0,1 m en objetivo, periodo de 18 s) + parallax de puntero solo con `pointer: fine` (±0,35 m X, ±0,2 m Y, amortiguado en 0,6 s). Ambos se pausan con el botón y se desactivan con movimiento reducido.
- **«Mueve el sol»**: `t ∈ [0,1]` → az de 80° a 280° pasando por el norte; `el = 8 + 60·sin(πt)`. Actualiza la luz, el cielo y la sombra. Solo es visual: **no muestra cifras de producción**.
- **Anotaciones**: `Html` de drei (`aria-hidden`) o proyección manual a DOM. Máximo 3 visibles a la vez y nunca encima del HUD ni de los controles.

### 5.7 Interacción de scroll y controles accesibles
- La etapa activa la fija el **scroll nativo**: un `IntersectionObserver` sobre los `article`, con `rootMargin "-45% 0px -45% 0px"`. **No se secuestra el scroll** ni se usa scrub obligatorio.
- El navegador de etapas, Anterior y Siguiente **desplazan la página** al `article` correspondiente (`scrollIntoView`, instantáneo con movimiento reducido), así que la fuente de verdad sigue siendo el scroll.
- Teclado: Tab llega a los controles en el orden HUD → navegador → Anterior → Siguiente → Pausar → Versión estática. Todos se activan con Enter o Espacio. Cada etapa tiene un ancla `#etapa-n` enlazable.
- `aria-live="polite"`: «Etapa 5 de 8: Módulos».
- Tecnología: anatomía con botones y control segmentado; en escritorio, arrastre horizontal opcional (`touch-action: pan-y`; nunca en táctil). **Sin OrbitControls** en ninguna escena narrativa.

### 5.8 Niveles de dispositivo y degradación
| Nivel | Condición | Ajustes |
|---|---|---|
| **A alto** | WebGL2, sin `saveData`, `hardwareConcurrency ≥ 8`, `deviceMemory ≥ 8` (o desconocido con `pointer: fine`), viewport ≥ 1080 | DPR ≤ 1,75, sombras de 2048, anisotropía 8, textura del módulo 1024, 16 vecinos, entorno de 128 |
| **B medio** | WebGL2, sin `saveData`, núcleos ≥ 4, memoria ≥ 4 (o desconocida) | DPR ≤ 1,5, sombras de 1024, anisotropía 4, textura de 512, 8 vecinos, entorno de 64, sin busbars |
| **C estático** | Sin WebGL2, `saveData`, memoria < 4, núcleos < 4, contexto perdido, error de escena, caída de rendimiento o «Ver versión estática» | Sin canvas: pósters + anotaciones HTML |
- `PerformanceMonitor` de drei: con caída sostenida se pasa de A a B; si la mediana es < 30 fps durante 4 s, se pasa a C con un fundido y se recuerda en `sessionStorage` (con try/catch).
- `ErrorBoundary` alrededor del canvas, más el evento `webglcontextlost` → C. Sin mensajes de error al usuario.
- **El movimiento reducido no cambia el nivel**: cambia la coreografía (cortes y estados finales).

### 5.9 Respaldo estático y pósters
- **Pósters generados desde la misma escena** con una ruta de desarrollo `/escena/poster?plano=hero|etapa-1…8|modulo-frontal|modulo-posterior&w=&h=`, capturada con Playwright y convertida a AVIF + WebP (`sharp`). Tamaños: hero 1920×1200 y 900×1125; etapas 1600×1000 y 900×800; módulo 1200×1200. Mismo encuadre que el canvas, para que el fundido póster → canvas no se note.
- Las anotaciones del modo estático son HTML en coordenadas porcentuales sobre el póster.
- En la Instalación estática, el póster fijo cambia con la etapa activa (fundido de 200 ms; corte con movimiento reducido).
- **Mientras no existan pósters** (desarrollo): ilustración SVG «plano» de unos 6 KB con una axonometría de líneas de la casa, 4 celdas en la losa y el arco solar, en `ink-900` sobre `paper-100`.
- Las imágenes llevan siempre `width`/`height` o `aspect-ratio` reservados (CLS).

---

## 6. Modo presentación (`/presentacion`)

**Propósito**: pantalla de feria o reunión. Escenario 16:9 centrado con bandas `night-950`. Tipografía en unidades `cqw` del escenario (design-system §4.2). Superficie noche; el logo va **en sello blanco**.

**Diapositivas (11)**:
1. **Portada**: sello con el logo apilado, H «Energía solar para viviendas en Cochabamba», escena del hero en vivo (o su póster) y la indicación «Pulsa → para comenzar».
2. **Por qué solar en casa**: los 3 primeros beneficios, una frase grande por línea.
3. **Sobre los cortes de luz**: la nota honesta a pantalla completa.
4. **Tecnología**: módulo 3D con la anatomía. Alterna frontal y posterior cada 6 s solo si la reproducción automática está activa.
5. **El sistema completo**: el diagrama.
6. **Instalación**: una diapositiva con **8 subpasos**. → avanza la etapa y, después de la 8, pasa a la diapositiva siguiente; ← retrocede igual.
7. **Source + Services**: el díptico.
8. **Modalidades**: las 3 en columnas de texto separadas por filetes (no tarjetas).
9. **Cómo cuidamos la calidad**: la regla de 5 pasos.
10. **Solicita tu asesoramiento**: botón **«Abrir formulario»**, que abre el formulario en una capa. QR solo si existe `NEXT_PUBLIC_SITE_URL` (generado en local; sin servicios externos).
11. **Cierre**: sello con el logo y «Gracias».

**Controles**: barra inferior con Anterior, Siguiente, contador «04 / 11» en mono, arco solar de progreso, Reproducción automática (12 s, apagada por defecto), Pantalla completa y Salir (vuelve a `/`). Se oculta tras 4 s de inactividad y reaparece con ratón, toque o foco. Nunca se oculta si tiene el foco.
**Teclado**: ←/→, RePág/AvPág, Espacio/Mayús+Espacio, Inicio/Fin, `F` pantalla completa, `A` reproducción automática, `1`–`9` salto directo, Esc sale de pantalla completa. **Táctil**: deslizar a izquierda o derecha (además de los botones).
**Accesibilidad**: cada diapositiva es `section` con `aria-roledescription="diapositiva"` y `aria-label="4 de 11: Tecnología"`. La región viva anuncia el cambio y el foco se mantiene en el control usado. La reproducción automática se pausa al interactuar, al pasar el ratón por los controles o con el formulario abierto.
**Modo kiosco** (`/presentacion?kiosco=1`): el formulario no usa `autocomplete` y, tras un envío correcto, muestra el agradecimiento 8 s y **borra los campos**. Tras 90 s de inactividad aparece el aviso «¿Sigues ahí?» con una cuenta atrás de 10 s; después vuelve a la diapositiva 1 y borra el formulario. La solicitud se registra con origen «Modo presentación» si Codex guarda el origen.
**Aceptación**: a 1920×1080 y a 1280×720 nada se desborda del escenario y el texto de cuerpo es ≥ 28 px a 1080p.

---

## 7. CRM (`/admin`)

**Tono**: el mismo sistema en versión de trabajo: papel, superficies blancas, denso pero tranquilo, sin degradados salvo el botón primario. Solo superficie clara.

**Acceso** (`/admin` sin sesión): panel centrado de 400 px sobre `paper-50`, `logo-lockup` (120 px, `multiply`), H1 «Acceso al CRM», campos «Usuario» y «Contraseña» (con botón mostrar/ocultar) y botón primario «Ingresar».
- Error: «Usuario o contraseña incorrectos.»
- Límite de intentos: «Demasiados intentos. Espera unos minutos e inténtalo de nuevo.»
- Sesión caducada: banner «Tu sesión expiró. Ingresa nuevamente.»

**Escritorio (≥ 1080)**:
- **Barra superior** de 64 px: `logo-mark` de 28 px + «K’antati Solar · CRM» (Instrument 600). A la derecha: secundario `sm` **Exportar CSV ({n})** con icono `download` y menú de usuario con **Cerrar sesión**.
- **Título**: H1 «Solicitudes» + `small` «Contactos recibidos desde el formulario web.»
- **Resumen (métricas reales)**: una **franja** horizontal (no tarjetas) dividida por filetes, con 6 valores: Total · Nuevo · Contactado · Interesado · No interesado · Últimos 7 días. Número en mono de 32 px + etiqueta de 13 px. Debajo, barra proporcional de 6 px por estado (`cell-500` / `sun-400` / `leaf-700` / `#A89F95`), visible solo si total > 0, con su equivalente textual oculto visualmente. Cada estado es un botón de filtro (`aria-pressed`). **Con 0 registros, todo vale 0**: nunca valores de ejemplo.
- **Barra de herramientas**:
  - Búsqueda: «Buscar por nombre, teléfono, zona o correo», con 250 ms de debounce y el atajo `/`.
  - Filtro segmentado: Todos · Nuevo · Contactado · Interesado · No interesado, con conteos.
  - Orden: Más recientes · Más antiguos · Nombre (A–Z).
  - «Mostrando 24 de 97» y «Limpiar filtros».
- **Tabla** (design-system §9.10). Columnas:
  - **Nombre** (600, correo debajo en `caption` `ink-500`)
  - **Teléfono** (mono)
  - **Zona**
  - **Factura aprox.** («Bs 350», mono, alineada a la derecha; «—» si está vacía)
  - **Canal**
  - **Estado** (insignia)
  - **Recibido** («hace 2 h», con la fecha y hora absolutas «11/11/2026 14:32» en `title` y en el lector de pantalla)
  - Paginación de 25 por página: «Anterior · 1 2 3 4 · Siguiente».
- **Cajón de detalle** (520 px):
  - Encabezado: nombre en Fraunces de 28 px, «Recibido el 11 nov 2026, 14:32» y **selector de estado** destacado, que guarda al instante (optimista, con reversión si falla) y muestra el toast «Estado actualizado: Contactado».
  - Acciones rápidas (secundarios `sm`): **Llamar** (`tel:`), **WhatsApp** (`https://wa.me/591…`, nueva pestaña con `rel="noopener"`) y **Correo** (`mailto:`, solo si hay correo).
  - **Datos** (`dl`): Teléfono, Correo, Zona, Factura aproximada, Canal preferido, Consentimiento («Aceptado el …»), Origen.
  - **Comentarios del cliente**: bloque de cita con `white-space: pre-wrap`.
  - **Notas internas**: cronología (la más reciente arriba) con fecha y texto. Área de texto (máx. 2000) + **Agregar nota** (también con Ctrl/Cmd+Enter). Toast: «Nota guardada».
  - **Editar datos**: los campos pasan a modo edición con las mismas validaciones que el formulario público; botones «Guardar cambios» y «Cancelar». Al cerrar con cambios sin guardar: «Tienes cambios sin guardar. ¿Descartarlos?».
  - **Zona de riesgo** (al final, separada por un filete): enlace de peligro **Eliminar solicitud** que abre un diálogo. Título «¿Eliminar la solicitud de {nombre}?», texto «Se borrarán sus datos y sus notas. Esta acción no se puede deshacer.», botones **Cancelar** (foco inicial) y **Eliminar** (peligro). Toast: «Solicitud eliminada».
- **CSV**: exporta **el resultado filtrado actual** (todo, si no hay filtros); el botón muestra el conteo. Archivo `kantati-solicitudes-AAAA-MM-DD.csv`. Recomendado: UTF-8 con BOM y separador `;` para Excel en español (lo decide Codex), con protección contra fórmulas.
- **Estados**:
  - Carga: 8 filas de esqueleto.
  - Vacío: «Aún no hay solicitudes. Cuando alguien complete el formulario, aparecerá aquí.»
  - Sin resultados: «No encontramos solicitudes para “{q}”.» + «Limpiar búsqueda».
  - Error: «No pudimos cargar las solicitudes.» + «Reintentar».

**Móvil (< 768)**:
- Barra de 56 px con la marca, «Solicitudes» y un menú (Exportar CSV, Cerrar sesión).
- Métricas en una rejilla de 3×2 de números con filetes (sin tarjetas).
- Búsqueda a todo el ancho. Los chips de estado **se envuelven** (sin scroll horizontal).
- **Filas** (no tarjetas) separadas por filetes: nombre + insignia; «zona · hace 2 h»; teléfono en mono.
- Al tocar una fila se abre una **hoja a pantalla completa** con «← Solicitudes» y una barra inferior fija con Llamar y WhatsApp.

---

## 8. Riesgos de diseño y mitigaciones

| # | Riesgo | Mitigación |
|---|---|---|
| 1 | El logo es un JPEG sin alfa: aparece un recuadro blanco sobre fondos de color | `multiply` sobre papel y sello blanco sobre oscuro (design-system §2). Criterio A1. Pedir SVG o PNG transparente al propietario |
| 2 | El bloque horizontal de la cabecera es una disposición derivada | No modifica ninguna pieza; requiere el visto bueno de Andre. Alternativa: solo el logotipo |
| 3 | Fraunces puede sentirse «literaria» | Pesos de 520–560 y `opsz` alto la hacen arquitectónica. Si el propietario la rechaza, se cambia **solo** `--font-display` (alternativa: Bricolage Grotesque, OFL) sin tocar la composición |
| 4 | Alcance y rendimiento del 3D en móviles medios | Niveles A/B/C, pósters primero, presupuestos medibles y bajada automática de nivel. El sitio está completo sin canvas |
| 5 | Verosimilitud de la «casa cochabambina» | Losa con parapeto, tanque negro, ladrillo visto, garaje de teja, muro con reja y jacarandá; estética de maqueta, no de foto. Revisar con el propietario en la fase de capturas |
| 6 | Bifacial sobre techo (aporte posterior limitado) | Se montan soportes inclinados sobre losa clara (plausible) y el copy no cuantifica ninguna ganancia |
| 7 | La metáfora del sol en movimiento podría leerse como «instalación en un día» | El copy nunca menciona duraciones; el sol es solo luz |
| 8 | La nota sobre cortes puede reducir la conversión | Es obligatoria por los requisitos. Se redacta en positivo («lo evaluamos») y enlaza con la modalidad de baterías |
| 9 | Dimensiones del módulo sin verificar | Sin cotas en la escena ni en el texto; proporción aproximada marcada en el código como `// proporción aproximada, sin verificar` |
| 10 | Exceso de firmas visuales | Límites: un arco por viewport, una nota por sección y degradado solo en usos permitidos (criterio A12) |
| 11 | Canvas fijo + `svh` en iOS Safari (barra de direcciones) | Usar `svh`/`dvh`, nunca `vh` en lo fijo; probar en un iPhone real o en un emulador WebKit |
| 12 | El español alarga los textos y desborda a 320 px | `text-wrap`, `overflow-wrap` y pruebas a 320/360 (criterios A4 y A5) |
| 13 | Privacidad en un dispositivo compartido (feria) | Modo kiosco con borrado y sin autocompletar |
| 14 | Marca de terceros (Bluesun) | Solo el nombre como referencia; sin logos ni recreaciones |
| 15 | Contraste del borde derecho (amarillo) del botón primario sobre papel: 1,57 | Borde interior de 1 px `ink` al 12 % y texto ≥ 5,18:1 en todo el degradado; la identidad del botón la da el texto |

---

## 9. Criterios de aceptación visual medibles

**A1 Logo**: en ningún fondo distinto del blanco se ve un recuadro. Prueba: muestrear 4 píxeles fuera de las esquinas de la caja del logo, que deben coincidir con el fondo de la sección (±3 en cada canal RGB) en la cabecera, el pie, el login del CRM y la presentación. Ningún derivado se muestra por encima de 1:1 en píxeles de dispositivo.
**A2 Contraste**: axe-core sin violaciones de `color-contrast` en `/`, `/admin` (con 12 registros de prueba), `/admin` vacío y `/presentacion`. Los pares usados coinciden con la tabla de design-system §3.4.
**A3 Hero escritorio (1440×900)**: H1 de 88–96 px y ≤ 4 líneas; CTA primario y H1 visibles sin scroll; la ventana 3D ocupa ≥ 50 % del ancho del viewport; cabecera de 72 px.
**A4 Hero móvil (390×844 y 360×800)**: H1 de 44 px y ≤ 5 líneas; el borde inferior del CTA primario queda ≤ 790 px; la ventana 3D asoma ≥ 120 px sobre el pliegue.
**A5 Sin scroll horizontal**: `document.documentElement.scrollWidth === innerWidth` a 320, 360, 390, 414, 768, 1080, 1440 y 1920 px, en `/`, `/admin` y `/privacidad`.
**A6 Tipografía**: cuerpo de 16–17 px; párrafos ≤ 62ch; ningún H1 ni H2 termina en una sola palabra a 390 y a 1440; 0 peticiones de fuentes a terceros; peso total de fuentes ≤ 130 KB.
**A7 Rendimiento**: se cumplen los presupuestos de design-system §11, con informe de Lighthouse (móvil y escritorio) y `renderer.info` (llamadas de dibujo y triángulos) en las etapas 1, 5 y 8.
**A8 FPS**: mediana ≥ 50 durante las transiciones en el escritorio de referencia; si en el Android medio o en el perfil emulado la mediana es < 30, el sitio pasa al nivel C sin errores en la consola.
**A9 Respaldo**: con WebGL desactivado (`--disable-webgl`), el hero muestra póster + anotación, Tecnología muestra los pósters frontal y posterior, Instalación cambia sus 8 imágenes, 0 errores no capturados y CLS ≤ 0,05.
**A10 Movimiento reducido**: con la emulación activa, no se anima ninguna transformación CSS, la cámara 3D cambia por corte, todo el contenido es visible sin scroll previo y la presentación no avanza sola.
**A11 Instalación**: las 8 etapas se alcanzan con scroll, con el navegador, con Anterior/Siguiente y solo con teclado; la región viva anuncia cada una; `#etapa-5` lleva directamente a la etapa 5 con la escena correcta; al volver hacia arriba, la escena coincide con la etapa.
**A12 Disciplina visual**: ninguna sección tiene ≥ 3 elementos idénticos con borde y sombra en rejilla; el degradado solo aparece en los usos permitidos; como máximo un arco solar decorativo por viewport; en la escena hay exactamente 4 módulos, que miran al norte, sin logos.
**A13 Foco**: todo control interactivo muestra un indicador de ≥ 2 px con ≥ 3:1; nunca queda tapado por la cabecera ni por la barra CTA móvil; el orden de tabulación sigue el orden visual.
**A14 Táctil**: controles primarios ≥ 44×44; todos ≥ 24×24.
**A15 Formulario**: errores en español junto al campo y en el resumen enfocado; un doble clic en «Quiero energía solar en mi hogar» crea **1** registro; el éxito sustituye al formulario y recibe el foco; un fallo de red conserva los datos; el kiosco borra los datos tras el éxito y tras la inactividad.
**A16 Copy**: la búsqueda de la lista de exclusión (§2) sobre el texto renderizado de todas las rutas públicas devuelve 0 resultados; los CTA usan exactamente las dos etiquetas aprobadas.
**A17 CRM**: a 1440×900 se ven ≥ 8 filas sin scroll; las métricas coinciden con la base de datos en una prueba sembrada (p. ej., 5/3/2/2 → Total 12); con 0 registros se muestran ceros y el estado vacío; a 390 no hay scroll horizontal y el detalle se abre a pantalla completa.
**A18 Presentación**: 11 diapositivas operables por teclado, puntero y gestos; texto ≥ 28 px a 1080p; sin desbordes a 1280×720; reproducción automática pausable.
**A19 Escena (revisión humana con capturas)**: el módulo se lee como vidrio con rejilla de medias celdas y marco; la casa se lee como una vivienda cochabambina de 2 plantas; la luz cambia de amanecer (etapa 1) a atardecer (etapa 8); en ninguna etapa las etiquetas tapan el HUD ni los controles.

---

## 10. Checklist de revisión con capturas reales (entrega de Codex a Claude)

Formato: PNG, nombre `NN-viewport-seccion-estado.png` (p. ej., `05-d1440-instalacion-etapa4.png`). Capturas de viewport (no solo de página completa), con el estado de carga terminado. Incluir también el JSON de Lighthouse y las cifras de `renderer.info`.

**Escritorio 1440×900**
- [ ] D01 Hero (scroll 0), canvas cargado
- [ ] D02 Hero en el nivel C (póster)
- [ ] D03 Cabecera tras el scroll + enlace activo «Tecnología»
- [ ] D04 Beneficios (con la columna izquierda sticky visible)
- [ ] D05 Tecnología, cara frontal + punto 1 activo
- [ ] D06 Tecnología, cara posterior + punto 2 activo
- [ ] D07 Diagrama «El sistema completo»
- [ ] D08–D15 Instalación, etapas 1 a 8 (una captura por etapa)
- [ ] D16 Panel de conversión tras la etapa 8
- [ ] D17 Soluciones: díptico + tab «Conectado a la red»
- [ ] D18 Soluciones: tab «Con baterías»
- [ ] D19 Nosotros (declaración + regla)
- [ ] D20 Contacto vacío · D21 Contacto con errores + resumen · D22 Contacto con éxito
- [ ] D23 Pie
- [ ] D24 Foco de teclado visible en: CTA del hero, navegación, navegador de etapas, un campo y la casilla
- [ ] D25 `/admin` acceso · D26 lista con 12 registros · D27 cajón de detalle con notas · D28 diálogo de eliminación · D29 estado vacío · D30 sin resultados
- [ ] D31 `/presentacion` portada (1920×1080) · D32 Instalación, subpaso 5 · D33 CTA + formulario de kiosco · D34 1280×720 sin desbordes

**Móvil 390×844 (y 360×800 para M01, M05 y M09)**
- [ ] M01 Hero · M02 menú abierto · M03 barra CTA móvil visible
- [ ] M04 Beneficios · M05 Tecnología (canvas + anatomía)
- [ ] M06 Instalación, etapa 1 · M07 etapa 5 · M08 etapa 8 + conversión
- [ ] M09 Soluciones (díptico apilado + tabs) · M10 Nosotros (regla vertical)
- [ ] M11 Contacto con errores · M12 Contacto con éxito
- [ ] M13 `/admin` lista · M14 detalle a pantalla completa

**Variantes**
- [ ] V1 WebGL desactivado: hero e Instalación (escritorio y móvil)
- [ ] V2 Movimiento reducido: hero e Instalación (con una etapa intermedia)
- [ ] V3 Zoom al 200 % a 1280 px: hero y formulario
- [ ] V4 Ancho de 320 px: hero, Instalación y formulario
- [ ] V5 `forced-colors` (si el entorno lo permite): botones y foco

**Claude revisará**: los criterios A1–A19, la jerarquía, el ritmo de superficies, la calidad de la escena, la verosimilitud de la casa, el copy y la lista de exclusión. Devolverá correcciones priorizadas (bloqueante / importante / pulido) en `docs/design-system.md` o `docs/creative-direction.md`, sin editar el código.

---

## 11. Handoff a Codex

**Orden de implementación sugerido**
1. Tokens (design-system §12), fuentes autoalojadas, derivados del logo y favicon.
2. Maquetación completa **sin 3D**: todas las secciones con la ilustración SVG de respaldo, el formulario funcional y la cabecera/menú/barra CTA. Así el sitio es aceptable aunque el 3D se retrase.
3. CRM completo (lista, detalle, notas, edición, eliminación, CSV y estados).
4. Escena base: casa + módulo + cielo + luces, en la Opción A con el nivel B.
5. Coreografía de las 8 etapas + hero + Tecnología, movimiento reducido y controles.
6. Niveles, `PerformanceMonitor` y respaldo; pipeline de pósters.
7. Modo presentación y kiosco.
8. Capturas según §10 + Lighthouse + `renderer.info`, y envío a Claude.

**Libertad de Codex sin consultar**: coordenadas exactas de cámara y luz, intensidades, valores de material, nombres de componentes y archivos, ±40 px en breakpoints, uso de Tailwind o CSS Modules, número de vecinos y crestas, librería de tweens (maath o GSAP; si se usa GSAP, sin plugins de pago).

**Consultar o avisar antes de**: cambiar familias tipográficas, la paleta, el orden de las secciones, las etiquetas de los CTA o el número de etapas; añadir afirmaciones, cifras o fotos; quitar la nota sobre cortes; usar OrbitControls o scroll secuestrado.

**No hacer**: HDRI o `Environment preset` desde un CDN; Google Fonts por CDN; rejillas de tarjetas; fotos de stock; texto blanco sobre `flame-500`; `alert`/`confirm` del navegador; mostrar datos de ejemplo en las métricas del CRM.

**Inventario de componentes** (orientativo): `SiteHeader`, `MobileMenu`, `MobileCtaBar`, `SkipLink`, `LaminaHeader`, `Button`, `TextLink`, `Annotation`, `SunArc`, `CellGlyph`, `HonestNote`, `BenefitLedger`, `DayCurve`, `AnatomyList`, `SpecSheet`, `SystemDiagram`, `InstallStory` (+ `StageArticle`, `StageHud`, `StageNav`, `SceneControls`), `ConversionPanel`, `Diptych`, `ModalityTabs`, `QualityRuler`, `LeadForm` (+ `ErrorSummary`, `SuccessPanel`), `SiteFooter`, `ReduceMotionSwitch`, `SceneCanvas`/`SceneViews`, `HouseModel`, `PvModule`, `Sky`, `Ridges`, `Neighborhood`, `CameraRig`, `SunRig`, `PosterFallback`, `Presentation` (+ `Slide`, `DeckControls`, `KioskForm`), `AdminShell`, `MetricsStrip`, `LeadsTable`, `LeadRow`, `LeadDrawer`, `StatusBadge`, `StatusSelect`, `NotesTimeline`, `ConfirmDialog`, `Toast`, `EmptyState`.

**Pendientes del propietario** (no bloquean la implementación):
1. Logo vectorial o PNG transparente.
2. Aprobación del bloque horizontal de la cabecera.
3. Significado de «K’antati», por si se quiere publicar.
4. Preferencia de techo para la maqueta (v1: losa con soportes inclinados + garaje de teja).
5. Canales de contacto definitivos (WhatsApp / Llamada / Correo).
6. Texto legal de privacidad.
