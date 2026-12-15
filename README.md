# QA Automation Portfolio

Proyecto acumulativo de la Ruta QA Automation con IA. Cada sesión agrega algo y nada se borra: el
historial de Git cuenta cómo creció.

**Sistema bajo prueba:** [Academia sin Humo](https://playground.calidadsinhumo.com) · especificación
en [/documentacion](https://playground.calidadsinhumo.com/documentacion).

## Descripción
- Este proyecto de automatización de pruebas funcionales E2E (End-to-End) para validar el comportamiento del módulo de registro de usuarios.

- La automatización permite verificar el cumplimiento de los requisitos funcionales mediante escenarios positivos, negativos, validaciones de campos obligatorios, reglas de negocio y pruebas de límites.

## Objetivos 
- Validar que el módulo de registro funcione correctamente ante diferentes escenarios de entrada, verificando que:

- Los usuarios puedan registrarse con información válida
- Se identifiquen los campos obligatorios.
- Se validen los formatos y longitudes permitidas.
- Se impida el registro de información que no cumpla las reglas de negocio.
- Se visualicen correctamente los mensajes de confirmación y error.

## Módulo de registro (guía rápida)

El módulo de registro cubre desde los requisitos hasta tres niveles de pruebas automatizadas:

1. **Documentación y casos:** nace en `docs/HU-registro.md` (`REQ-R01`–`REQ-R07`). De ahí salen los 28 casos E2E (`docs/casos-registro.md`, auditados en `docs/revision-registro.md`) y su mapeo para API (`docs/casos-api-registro.md` junto con `docs/contrato-api.md` §4).
2. **Pruebas E2E (UI):** `tests/e2e/registro-casos.spec.ts` usa el Page Object `pages/registrocasos.page.ts` (vía fixture `registroCasosPage`) para validar los 28 escenarios en pantalla (`C01`–`C28`).
3. **Pruebas API:** `tests/api/register.api.spec.ts` usa `services/register.service.ts` (fixture `registroApi`) contra `POST https://academia-sin-humo.vercel.app/api/register` en los 8 casos con status definido en el contrato (`201` éxito y `422` correo duplicado). `C24` (limpiar formulario) es solo UI.
4. **Pruebas integradas (API + UI):** `tests/integrado/registro-consistencia.spec.ts` valida los 3 flujos críticos de punta a punta sobre `https://academia-sin-humo.vercel.app` compartiendo sesión (`page.request`): alta en API → rechazo en UI, alta en UI → `422` en API, y alta en API → inicio de sesión en `/login`.

## Comandos

```bash
npm install
npx playwright install chromium
npm test
npx playwright test tests/e2e/registro-casos.spec.ts
npx playwright test tests/api/register.api.spec.ts
npx playwright test tests/integrado/registro-consistencia.spec.ts
```

| Comando | Para qué |
|---|---|
| `npm test` | Ejecuta todos los tests. |
| `npm run test:list` | Lista los tests sin ejecutarlos. |
| `npm run test:ui` | Abre el modo interactivo de Playwright. |
| `npm run report` | Abre el último reporte HTML. |

## Estructura

```
qa-automation-portfolio-main/
│
|docs/   "Historias, casos, contrato, estrategia, mapa de selectores y revisiones"
│   ├── HU-registro.md
│   ├── casos-registro.md
│   ├── revision-registro.md
│   ├── contrato-api.md
│   └── casos-api-registro.md
|
├── evidence/   "Evidencia de HTML y validaciones"
│   └── registro-form.html
|
├── pages/ "Page Objects"
│   ├── registro.page.ts
│   └── registrocasos.page.ts
|
├── services/ "Service Objects de API"
│   └── register.service.ts
|
├── reports/ "Reportes de ejecución y revisión"
│   └── reporte-registrocasos.md
│   └── reporte-ejecuciones-registro.md  

├── tests/  "Tests de Playwright"
│   ├── fixtures.ts
│   ├── e2e/
│   │   └── registro-casos.spec.ts
│   ├── api/
│   │   └── register.api.spec.ts
│   └── integrado/
│       └── registro-consistencia.spec.ts
│
├── test-results/
│   └── Evidencias de ejecución y errores
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md

```

## Historia del proyecto

| Sesión | Aporte | Evidencia |
|---|---|---|
| S1 | Criterio para validar salidas de IA | `evidence/s1-validacion-ia.md` · `docs/prompt-template.md` |
| S2 | Reporte de las las pruebas ejecutadaad | `reports/reporte-registrocasos.md` |
| S3 | Procedimiento para elegir selectores | `docs/mapa-selectores.md` (primera mitad) |
| S4 | Locators semánticos comprobados en el registro real | `tests/registro-casos.spec.ts` |
| S5 | JavaScript esencial y orden de ejecución asíncrona | `tests/orden-ejecucion.spec.ts` · `docs/js-esencial.md` |
| S6 | Lectura del contrato de la API | `docs/contrato-api.md` |
| S7 | Sistema de la IA en el repo y priorización por riesgo | `.agents/agents.md` · `.agents/rules/criterio-qa.md` · `.agents/skills/priorizar-automatizacion/` · `docs/estrategia-automatizacion.md` |
| S8 | Casos de prueba derivados de historias de usuario | `docs/HU-registro.md` · `.agents/skills/derivar-casos-de-hu/` · `docs/casos-registro.md` |
| S9 | Revisión de casos con rúbrica | `docs/casos-registro.md` · `.agents/skills/revisar-con-rubrica/` · `docs/revision-registro.md` |
| S10 | `baseURL` compartida y fuente del primer test E2E del login | `playwright.config.ts` · `docs/fuente-demostracions-c10.md` · `docs/mapa-selectores.md` |
