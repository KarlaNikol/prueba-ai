# Reporte consolidado de ejecuciones — Módulo de Registro

**Sistema / endpoints evaluados:**
- UI E2E: `https://playground.calidadsinhumo.com/registro`
- API: `POST https://academia-sin-humo.vercel.app/api/register`
- Integrado (actualizado): `https://academia-sin-humo.vercel.app` (`/api/register`, `/registro`, `/login`)

**Fuentes registradas en este reporte:**
- `reports/reporte-registrocasos.md` (corrida E2E)
- Salida de runner y `playwright-report/index.html` del `2026-12-14` (corrida API)
- Evidencias en `test-results/` (`error-context.md` y capturas `test-failed-1.png`) de la corrida Integrada

---

## Resumen general

| Capa | Archivo de pruebas | Total | Pasados | Fallidos | Estado |
|---|---|---:|---:|---:|---|
| **1. E2E (UI)** | `tests/e2e/registro-casos.spec.ts` | 28 | 25 | 3 | Con hallazgos reales de producto (`C24`, `C06`, `C18`) |
| **2. API** | `tests/api/register.api.spec.ts` | 8 | 8 | 0 | Verde (`201` exitosos y `422` correo duplicado) |
| **3. Integrado (API + UI)** | `tests/integrado/registro-consistencia.spec.ts` | 3 | 0 | 3 | Falló antes del ajuste de origen/sesión; **pendiente reejecutar versión actualizada** |

---

## 1. Ejecución E2E — `tests/e2e/registro-casos.spec.ts`

* **Fuente:** `reports/reporte-registrocasos.md` (`evidence/validacion-registro-casos.txt`)
* **Total ejecutados:** `28` (`C01`–`C28`)
* **Aprobados:** `25`
* **Fallidos:** `3`
* **Duración:** `1.4 minutos`

### Casos fallidos observados

| Caso | REQ | Error observado |
|---|---|---|
| **C24** | `REQ-R06` | Tras el registro exitoso se mostró el mensaje de éxito, pero el formulario no se limpió completamente: el campo **Nombre completo** conservó `Laura Torres` (esperado `''`, falló `toHaveValue('')` con timeout `5000 ms`). |
| **C06** | `REQ-R04` | Con contraseña de 65 caracteres no apareció el mensaje esperado `"La contraseña no puede tener más de 64 caracteres"` (falló `toBeVisible()` tras `5000 ms`). |
| **C18** | `REQ-R03` | Con email con arroba sin dominio con punto no apareció el mensaje esperado `"El email no tiene un formato válido"` (falló `toBeVisible()` tras `5000 ms`). |

---

## 2. Ejecución API — `tests/api/register.api.spec.ts`

* **Comando:** `npx playwright test tests/api/register.api.spec.ts`
* **Última corrida registrada (`2026-12-14`, `20:59:07` en `playwright-report/index.html` / `test-results/.last-run.json`):**
  * **Estado:** `passed` (`exit code: 0`)
  * **Total ejecutados:** `8`
  * **Aprobados:** `8` · **Fallidos:** `0`
  * **Duración:** `5.6s` (`5617 ms`; corrida previa verificada a las `20:20`: `8 passed`, `5.0s`)

### Detalle de los 8 tests ejecutados (`20:59:07`)

| # | Test | Status validado | Resultado | Duración |
|---|---|---|---|---:|
| 1 | `API-01 · REQ-R01..R05, REQ-R07 · registro exitoso con datos válidos devuelve 201 y datos del usuario` | `201` + `message` y `user` (`name`, `email`, `age`) | ✅ Pasó | `688 ms` |
| 2 | `API-04 · REQ-R04 · contraseña con 8 caracteres (mínimo inclusive) devuelve 201` | `201` + `message` y `user` | ✅ Pasó | `577 ms` |
| 3 | `API-05 · REQ-R04 · contraseña con 64 caracteres (máximo inclusive) devuelve 201` | `201` + `message` y `user` | ✅ Pasó | `577 ms` |
| 4 | `API-08 · REQ-R05 · edad igual a 16 (mínimo inclusive) devuelve 201` | `201` + `message` y `user` | ✅ Pasó | `541 ms` |
| 5 | `API-09 · REQ-R05 · edad igual a 99 (máximo inclusive) devuelve 201` | `201` + `message` y `user` | ✅ Pasó | `582 ms` |
| 6 | `API-27 · REQ-R02 · nombre con 3 caracteres (límite interior válido) devuelve 201` | `201` + `message` y `user` | ✅ Pasó | `637 ms` |
| 7 | `API-28 · REQ-R02 · nombre con 49 caracteres (límite interior válido) devuelve 201` | `201` + `message` y `user` | ✅ Pasó | `544 ms` |
| 8 | `API-02 · REQ-R07 · registrar un email ya existente devuelve 422` | `201` (alta previa) → `422` (duplicado) | ✅ Pasó | `941 ms` |

*(Nota: los 13 casos negativos de validación de `REQ-R01`–`REQ-R05` y los 6 condicionados de `docs/casos-api-registro.md` no forman parte de esta suite hasta definir sus status en `docs/contrato-api.md` §4; `C24` aplica solo a UI).*

---

## 3. Ejecución Integrada — `tests/integrado/registro-consistencia.spec.ts`

* **Corrida registrada (`2026-12-14`, previa al ajuste de `baseURL` y `page.request`):**
  * **Total ejecutados:** `3` (`INT-01`, `INT-02`, `INT-03`)
  * **Aprobados:** `0`
  * **Fallidos:** `3`

### Fallos observados en esa corrida (`test-results/*/error-context.md`)

| Caso | Paso que falló | Error literal observado | Causa diagnosticada |
|---|---|---|---|
| **INT-01** (`API-01 + C02 · REQ-R07`) | UI `/registro` (`registro-consistencia.spec.ts:33`) | `Waiting for getByText('Este email ya está registrado', { exact: true })` · en pantalla apareció `¡Registro exitoso! Tu cuenta ha sido creada.` (timeout `15000ms`). | El alta se hizo en `academia-sin-humo.vercel.app/api/register` (`request` aislado) y la UI abrió `playground.calidadsinhumo.com/registro` (otro origen/sesión). |
| **INT-02** (`C01 + API-02 · REQ-R07`) | API `POST /api/register` (`registro-consistencia.spec.ts:52`) | `Error: la API no rechazó con 422 el email recién registrado por UI` · `Expected: 422` · `Received: 201`. | La UI registró en `playground.calidadsinhumo.com/registro` y la API llamó a `academia-sin-humo.vercel.app/api/register` (no compartieron estado). |
| **INT-03** (`API-01 + L1 · REQ-L04`) | UI `/login` (`registro-consistencia.spec.ts:70`) | `Locator: getByTestId('login-welcome')` · `element(s) not found` · en pantalla apareció `Email o contraseña incorrectos`. | El alta se hizo en `academia-sin-humo.vercel.app/api/register` y `/login` abrió `playground.calidadsinhumo.com/login`. |

### Estado actual del archivo integrado

* Tras el diagnóstico, `tests/integrado/registro-consistencia.spec.ts` fue actualizado con `test.use({ baseURL: 'https://academia-sin-humo.vercel.app' })` y `new RegisterService(page.request)` para unificar origen y sesión entre API y UI.
* **Pendiente de reejecución:** la corrida más reciente de las `20:59:07` en `playwright-report/index.html` correspondió a `tests/api/register.api.spec.ts`, por lo que falta volver a correr `npx playwright test tests/integrado/registro-consistencia.spec.ts` para actualizar esta sección con el nuevo resultado.

