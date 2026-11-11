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
Web: http://127.0.0.1:3100 · CRM: /admin · Presentación: /presentacion?kiosco=1.
No sobrescribir .env.local si ya existe. En esta sesión hay una credencial aleatoria local en data/admin-initial-password.txt, fuera de Git. Puede reemplazarse con admin:setup.

## Verificar
```sh
npm run typecheck
npm test
npx playwright install chromium webkit
npm run test:e2e
npm run build
npm run backup
```
Los tests E2E levantan servidor/base separados. Playwright usa Chrome instalado; ajustar channel en playwright.config.ts si se utiliza Chromium. No ejecutar sobre una base real.

Fuentes del negocio y contradicciones en docs/source-traceability.md. Preparación de feria, secretos, almacenamiento y restauración en docs/deployment.md. Especificación visual en docs/design-system.md y docs/creative-direction.md. Revisión y mediciones en docs/testing-strategy.md.
