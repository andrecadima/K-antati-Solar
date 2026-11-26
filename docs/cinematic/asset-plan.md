# Plan de activos — «Primera luz»
Dirección de arte en `creative-direction.md` §3. Este documento registra el estado real de Higgsfield, los prompts definitivos, las derivaciones y la alternativa provisional.

## 1. Lista mínima (solo lo que sostiene la narrativa)
| ID | Activo | Origen | Uso | Estado |
|---|---|---|---|---|
| A1 | `hero-master` 16:9 4K | Higgsfield `gpt_image_2_6` | Hero escritorio; recortes para móvil y OG | **Bloqueado: 0 créditos** |
| A2 | `services-master` 4:5 2K | Higgsfield `gpt_image_2_6` | Servicios (editorial); presentación cap. 04 | **Bloqueado: 0 créditos** |
| P1–P6 | Pósters de instalación, etapas 1–6 | Escena procedural existente (`scripts/posters.mjs`), lo hace Codex | Fallback, móvil, no-JS | Pendiente, con las cámaras nuevas |
| P7–P8 | Pósters del módulo frontal/posterior sobre losa | Ídem | Tecnología sin WebGL | Pendiente |
| P0 | `hero-maqueta` (provisional) | Ídem: cámara de la etapa 1, primera luz | Hero mientras falte A1 | Pendiente |

**Vídeo: no se produce.** El relato en movimiento ya lo cubre la instalación 3D con scroll nativo. Un vídeo en el hero competiría con el LCP, duplicaría el relato y añadiría coste sin aportar información. Tampoco hay variantes de motion.

## 2. Estado real de Higgsfield (verificado en esta sesión, 11 nov 2026)
- **Conexión:** MCP `claude.ai Higgsfield` conectado en la sesión de Claude (no en la de Codex).
- **Herramientas reales expuestas** (entre otras): `generate_image`, `generate_image_batch`, `generate_video`, `models_explore`, `jobs_wait`, `show_generation_by_ids`, `upscale_image`, `outpaint_image`, `reframe`, `balance`, `get_preferences`, `list_workspaces`, `media_upload`, `media_confirm`.

| Llamada real | Resultado |
|---|---|
| `balance` | `credits: 0`, `subscription_plan_type: free` |
| `list_workspaces` | 1 workspace privado `b8e6cf7b-…760a`, plan `free`, `credits: 0`, `is_selected: false` |
| `get_preferences` | `auto_create_project: false` (se genera sin proyecto) |
| `models_explore get gpt_image_2_6` | admite 16:9 y 4:5, `resolution` 1k/2k/4k, `quality` hasta `max`; `unlim.available: false` |
| `generate_image get_cost` 16:9 · 4k · high | **4,25 créditos** |
| `generate_image get_cost` 21:9 · 4k · high | 4,25 créditos (descartado: el recorte 9:16 sale corto) |
| `generate_image get_cost` 4:5 · 2k · high | **2,75 créditos** |

**No se envió ningún trabajo**: no hay job IDs, URLs ni archivos generados. No se simuló generación, no se abrió el flujo de compra y no se sustituyó el proveedor por ImageGen ni por stock.

**Bloqueo único de activos:**
- Hacen falta **≥ 7 créditos** (4,25 + 2,75); se recomiendan **≥ 15** para permitir un único reintento por imagen.
- Decisión del usuario: recargar créditos o autorizar explícitamente generaciones gratuitas, si su cuenta las tuviera (hoy no aparecen).
- Con saldo, Claude ejecuta §3 y actualiza este documento con los IDs.

## 3. Protocolo de generación (cuando haya saldo)
1. Ejecutar `balance` y `get_cost` por imagen y confirmar que el total ≤ el presupuesto autorizado.
2. `generate_image` A1:
   - `model: gpt_image_2_6`, `aspect_ratio: 16:9`, `resolution: 4k`, `quality: high`, `count: 1`;
   - `use_unlim: false`;
   - sin `folder_id`.
3. `generate_image` A2: mismos parámetros salvo `aspect_ratio: 4:5` y `resolution: 2k`.
4. Esperar a que terminen y descargar los másters al scratchpad (fuera de `public/`).
5. Revisar cada imagen con la lista de aceptación. Si falla un punto: **un** reintento con el prompt corregido. Máximo 2 imágenes + 2 reintentos.
6. Derivar (§5) a `public/cinematic/` y registrar aquí: modelo, job ID, estado, coste, rutas y pesos.

**Lista de aceptación:**
- [ ] Tipología correcta: ≤ 2 plantas, losa con parapeto, cal + ladrillo visto, teja en el volumen bajo, tanque negro. Ni mansión ni vidrio de lujo.
- [ ] Sin texto, logos, marcas de agua ni señalética; el técnico, sin logos.
- [ ] Geometría sin deformaciones; manos y herramientas creíbles.
- [ ] Módulos (solo A1): sin herrajes visibles, no flotan; tras el parapeto.
- [ ] La zona del titular (dos tercios izquierdos y abajo) está tranquila; la casa cabe en un recorte 9:16.
- [ ] Grado dentro de la dirección: cálido/frío, apagado, sin HDR ni brillos.

## 4. Prompts definitivos
En inglés: es el idioma con mejor respuesta del modelo. La intención está descrita en español en la dirección creativa.

**A1 — hero-master (16:9, 4k, high)**
```
Photorealistic architectural photograph, first light of morning in Cochabamba, Bolivia, a high Andean valley city at 2,500 m. Subject: one modest contemporary single-family house, two storeys maximum, typical of Cochabamba neighbourhoods: flat reinforced-concrete roof slab with a low parapet, warm white lime-plaster walls combined with one vertical volume of exposed red brick, dark aluminium windows, a single-storey side garage with a red clay colonial tile roof, a black cylindrical water tank on the roof slab, a low street wall with a simple black metal railing. On the flat roof, mostly hidden behind the parapet, a small array of four dark blue-black solar modules on a low tilted frame; only their top edges catch the light, no mounting hardware visible. Composition: 16:9, camera slightly elevated at second-floor height from across a quiet residential street, 35 mm lens, corrected vertical lines, the whole house compact inside the right third of the frame. The left two thirds are calm: open clear sky and distant mountains softened by valley haze, and a softly shaded street-side wall in the lower-left foreground, clean negative space for headline text. Light: low warm sun from the right (east) grazing the facade and parapet, long soft shadows falling to the left, cool blue shade, clear high-altitude sky graded from pale warm ivory at the horizon to deep clear blue at the top. Grade: natural, restrained, slightly desaturated documentary architecture photography, warm highlights and cool shadows, lifted blacks, fine film grain. Neighbouring low houses and one molle tree only suggested at the edges. No people, no cars in focus, no sun disc, no lens flare, no text, no signage, no logos, no watermark. Not a mansion, not luxury glass architecture, no eco clichés, no lush green foliage, no neon or glow, no HDR look.
```

**A2 — services-master (4:5, 2k, high)**
```
Editorial documentary photograph, mid-morning on the flat concrete roof slab of a two-storey family house in Cochabamba, Bolivia. A solar technician seen from behind in three-quarter view, crouching beside the low parapet and measuring the roof with a yellow tape measure; plain dark navy work jacket and trousers with no logo or text, white safety helmet, work gloves; a clipboard rests on the parapet. No solar panels installed yet: this is the site evaluation. Beyond the parapet, the low-rise city of the Cochabamba valley, flat roofs, black water tanks, red brick and plaster, and distant mountains in soft haze. Strong clear high-altitude sunlight from the upper right, the crisp shadow of the parapet across the grey concrete, warm highlights and cool shade. Composition: vertical 4:5, 50 mm lens at standing eye level, the technician in the lower-left third, generous pale sky in the upper third. Quiet, observational, architectural editorial style, natural restrained colour, slightly desaturated, fine film grain. Face not visible, anatomically correct hands, realistic tools. No logos, no text, no watermark, no eco symbols, no green foliage, no lens flare, no posed smile.
```

**Ajustes de reintento** (solo si falla la lista):
- Módulos inverosímiles en A1: reemplazar la frase de módulos por `The flat roof slab is empty, only the parapet edge and the water tank catch the light.` El hero sigue funcionando: el sistema llega en la instalación.
- Casa demasiado grande o lujosa: añadir `small plot, simple materials, ordinary middle-class home`.
- Logo o texto en la ropa del técnico (A2): reforzar `completely plain unbranded clothing`.

## 5. Derivaciones (herramientas locales verificadas: ffmpeg con libaom-av1 y libwebp, cwebp 1.6)
```bash
OUT=public/cinematic
HERO=hero-master.png     # máster A1 (16:9, ~3840×2160), guardado fuera de public/
SERV=services-master.png # máster A2 (4:5)
HX=2600                  # centro x de la casa en px: medir en el máster
enc() { # $1 entrada  $2 filtro  $3 salida-sin-extensión
  ffmpeg -y -loglevel error -i "$1" -vf "$2" -c:v libaom-av1 -still-picture 1 -crf 32 -b:v 0 -cpu-used 4 "$3.avif"
  ffmpeg -y -loglevel error -i "$1" -vf "$2" -c:v libwebp -quality 78 -compression_level 6 "$3.webp"
}
for w in 2560 1920 1280; do enc "$HERO" "scale=$w:-2:flags=lanczos" "$OUT/hero-$w"; done
for w in 1080 750; do
  enc "$HERO" "crop=ih*9/16:ih:min(max($HX-ih*9/32\,0)\,iw-ih*9/16):0,scale=$w:-2:flags=lanczos" "$OUT/hero-portrait-$w"
done
for w in 1200 800; do enc "$SERV" "scale=$w:-2:flags=lanczos" "$OUT/services-$w"; done
ffmpeg -y -loglevel error -i "$HERO" -vf "scale=1200:-2:flags=lanczos,crop=1200:630" -q:v 3 "$OUT/og-1200x630.jpg"
ls -l "$OUT"
```

**Pesos objetivo:**
- `hero-2560` ≤ 350 KB y `hero-1920` ≤ 260 KB (AVIF);
- `hero-portrait-1080` ≤ 200 KB;
- `services-1200` ≤ 180 KB.

Si se superan, subir `crf` a 34–36 o bajar WebP a 72. Sin LQIP en base64: el color de reserva es `--cx-noche-900`.

`alt` en español:
- A1: «Vivienda de dos plantas en Cochabamba con la primera luz de la mañana sobre su techo (imagen conceptual)».
- A2: «Técnico midiendo una losa de techo durante una evaluación en Cochabamba (imagen conceptual)».

## 6. Alternativa provisional mientras falte A1/A2 (honesta, sin otro proveedor)
- **Hero:** póster P0 `hero-maqueta`.
  - Escena existente con la cámara de la etapa 1, sol 70°/12° y el grado de la §7 de la dirección creativa.
  - Formatos: 16:9 a 2560 y 9:16 a 1080.
  - Leyenda «Representación ilustrativa».
- **Servicios:** póster de la etapa 2 (zona del techo) recortado a 4:5, con leyenda «Representación ilustrativa».
- **Cambio de una línea:** Codex centraliza las rutas en un mapa `cinematicAssets` (`src/lib/cinematic-content.ts`). Cuando lleguen A1/A2 se sustituye `src`/`srcset` y la leyenda pasa a «Imagen conceptual». Mismas proporciones, sin cambios de layout.
- No referenciar archivos de `public/cinematic/` que aún no existen (evita 404).

## 7. Pósters 3D a regenerar (Codex, `scripts/posters.mjs` desde `/escena/poster`)
- **Instalación:**
  - `install-1…6` a 1920 × 1080 (16:9, con `filmOffset` de escritorio);
  - `install-1…6-mobile` a 900 × 1125 (4:5, `filmOffset` 0).
- **Módulo:** `module-front/back` a 1200 × 1500 sobre fondo losa, más móvil a 800 × 1000.
- **Formato:** WebP q 78 + AVIF crf 34.
- **Seguridad:** sin `preserveDrawingBuffer` en producción (patrón existente).

## 8. Blender (opcional, no bloquea esta iteración)
- No existen `.blend` ni `.glb`; la casa es procedural (Three.js/R3F).
- Solo si tras la revisión los pósters parecen demasiado de maqueta:
  1. exportar la escena con `GLTFExporter` desde la ruta de desarrollo `/escena`;
  2. renderizar con Blender 5.2.2 por CLI (`/Applications/Blender.app/Contents/MacOS/Blender -b -P render.py`), con Sky Texture procedural (sin HDRI externo), luz solar por keyframe, AgX y Cycles de 128 spp con denoise;
  3. renderizar los mismos encuadres de §7.
- **Atribución honesta:** «geometría procedural del proyecto, render en Blender». Nunca presentar la geometría actual como modelo de Blender.
