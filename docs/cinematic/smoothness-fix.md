# Reanudación fluida de la escena 3D

## Fallo reproducido

En el render bajo demanda, `useFrame` recibe el tiempo desde el último cuadro renderizado. Después de una pausa de 5,5 segundos, ese intervalo se sumaba al detector de rendimiento lento y disparaba la vuelta automática al póster. Evidencia anterior al cambio: `output/cinematic/smoothness/idle-before.json`, con `data-live` pasando de `true` a `false`, botón «Activar 3D» y ningún error de JavaScript.

El mismo intervalo largo se usaba directamente en la interpolación de cámara y giro del módulo, produciendo un salto al reanudarse.

## Corrección

- El detector solo cuenta cuadros consecutivos solicitados por la animación de cámara; las pausas no cuentan como lentitud.
- El intervalo usado para animar se limita a 1/30 s, conservando la amortiguación habitual cuando los cuadros son regulares.
- La cámara nueva empieza en el encuadre de la etapa visible. Al volver a montar la escena no llega volando desde una posición ajena.
- Campo de visión y posición transicionan juntos; la matriz de proyección solo se actualiza cuando corresponde.
- El giro frontal/posterior del panel usa el mismo límite temporal y comienza en la cara solicitada al montar.
- Se conserva 3D habilitado por defecto, render bajo demanda y una sola escena activa.

## Verificación

Build de producción y diez pruebas E2E correctas. La regresión nueva usa movimiento normal, pausa 5,5 s entre las etapas y comprueba que el canvas siga activo después de reanudar. Las pruebas previas de móvil automático, CRM, presentación, accesibilidad y fallbacks siguen pasando.

`scripts/cinematic-smoothness.mjs` mide cuadros realmente renderizados mediante llamadas WebGL durante cinco transiciones tras la pausa. Usa Chrome headless local, escritorio 1440×900 y móvil emulado 390×844, con escala de dispositivo 2 (DPR de canvas limitado por la app a 1,5). Resultados en `output/cinematic/smoothness/render-profile.json`; no equivalen a una medición en teléfono físico.

Medición posterior (escala 2):

| Perfil | Mediana | P95 | Cuadros >50 ms | 3D tras pausa |
|---|---:|---:|---:|---|
| desktop | 16.7 ms | 16.8 ms | 0 | true |
| mobile | 16.7 ms | 16.7 ms | 0 | true |
