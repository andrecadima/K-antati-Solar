# K’antati Solar
MVP residencial en español: Next.js, React, TypeScript, Three.js/R3F y SQLite. Dirección creativa real por Claude Opus 5.5 xhigh mediante Orca; implementación e integración por Codex.

## Iniciar
Node 24+.
```sh
npm ci
cp .env.example .env.local
npm run admin:setup
npm run dev
```
La web abre en http://127.0.0.1:3001. El CRM está en `/admin` y la presentación en `/presentacion?kiosco=1`.
Si ya existe `.env.local`, conserva ese archivo. `npm run admin:setup` prepara la credencial administrativa local.

Usa `npm run dev:lan` para acceder desde otros dispositivos en la misma red. Consulta la [guía de red local](docs/cinematic/local-network.md).

## Verificar
```sh
npm exec next typegen
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run backup
```
Los tests E2E requieren Google Chrome y usan un servidor y una base de pruebas independientes.

Fuentes del negocio y contradicciones en docs/source-traceability.md. Preparación de feria, secretos, almacenamiento y restauración en docs/deployment.md. Especificación visual en docs/design-system.md y docs/creative-direction.md. Revisión y mediciones en docs/testing-strategy.md.
