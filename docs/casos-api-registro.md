# Casos de prueba de API — POST /api/register · Academia sin Humo

**Endpoint bajo prueba:** `POST https://academia-sin-humo.vercel.app/api/register`
**Fuentes:**
- `docs/contrato-api.md` (§0, §4 `POST /api/register`)
- `docs/HU-registro.md` (HU-REG-01, `REQ-R01` a `REQ-R07`)
- `docs/casos-registro.md` (casos base `C01` a `C28`)
**Fecha:** 2026-12-14
**Responsable:** *(por firmar por la QA)*

> Documento de diseño y clasificación de casos para `tests/api/`.
> Reglas aplicadas: `.agents/rules/criterio-qa.md` (§1 y §5) y `.agents/skills/generar-tests-api/SKILL.md` (no inventar claves JSON, status codes ni respuestas que no figuren en `docs/contrato-api.md`).

---

## 1. Contexto

| | |
|---|---|
| **Objetivo** | Verificar a nivel HTTP (`POST /api/register`) la creación de cuentas de estudiante y la aplicación en el servidor de las reglas de validación y unicidad de email (`REQ-R01` a `REQ-R05`, `REQ-R07`). |
| **Quién lo usa** | El formulario de registro (UI) y cualquier cliente HTTP que invoque `/api/register`. |
| **Camino feliz** | Se envía `POST /api/register` con los datos válidos de un usuario nuevo → la API responde status `201` y JSON `{"message": "Registro exitoso", "user": {"name": "...", "email": "...", "age": "..."}}` (`docs/contrato-api.md` §4). |
| **Qué entra** | Payload JSON con nombre, email, contraseña y edad (`REQ-R01`). Claves exactas del request: `POR CONFIRMAR (P-API-1)` *(en respuesta figuran `name`, `email`, `age`)*. |
| **Qué sale** | En éxito: HTTP `201` con `message` y `user` (`name`, `email`, `age`). En rechazo (`REQ-R01`–`REQ-R05`, `REQ-R07`): HTTP y JSON de error `POR CONFIRMAR (P-API-2)`. |

---

## 2. Reglas de API (`RG-API`)

| ID | Regla (una condición comprobable en API) | Fuente | Estado en contrato |
|---|---|---|---|
| **RG-API-01** | Con los 4 datos válidos y email no existente, `POST /api/register` devuelve `201`, `message: "Registro exitoso"` y `user` con `name`, `email`, `age` (sin contraseña en respuesta). | `contrato-api.md` §4 · `REQ-R01`–`REQ-R05`, `REQ-R07` | Definida (`201` y JSON en §4) |
| **RG-API-02** | Si falta `name` (vacío o ausente), el endpoint rechaza el registro. | `REQ-R01` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-03** | Si falta `email` (vacío o ausente), el endpoint rechaza el registro. | `REQ-R01` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-04** | Si falta `password` (vacío o ausente), el endpoint rechaza el registro. | `REQ-R01` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-05** | Si falta `age` (vacío o ausente), el endpoint rechaza el registro. | `REQ-R01` · `REQ-R05` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-06** | Si `name` tiene menos de 2 caracteres, el endpoint rechaza el registro. | `REQ-R02` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-07** | Si `name` tiene más de 50 caracteres, el endpoint rechaza el registro. | `REQ-R02` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-08** | Si `email` no contiene `@`, el endpoint rechaza el registro. | `REQ-R03` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-09** | Si `email` no tiene dominio con punto tras el `@`, el endpoint rechaza el registro. | `REQ-R03` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-10** | Si `password` tiene menos de 8 caracteres (ej. `7`), el endpoint rechaza el registro. | `REQ-R04` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-11** | Con `password` de `8` y `64` caracteres (inclusive), el endpoint acepta (`201`). | `REQ-R04` | `201` definido; bordes válidos |
| **RG-API-12** | Si `password` supera los 64 caracteres (ej. `65`), el endpoint rechaza el registro. | `REQ-R04` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-13** | Si `age` es menor a 16 (ej. `15`), el endpoint rechaza el registro. | `REQ-R05` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-14** | Con `age` igual a `16` y `99` (inclusive), el endpoint acepta (`201`). | `REQ-R05` | `201` definido; bordes válidos |
| **RG-API-15** | Si `age` es mayor a 99 (ej. `100`), el endpoint rechaza el registro. | `REQ-R05` | Status/JSON de error `POR CONFIRMAR (P-API-2)` |
| **RG-API-16** | Si `email` ya existe en el sistema, el endpoint rechaza el registro con status `422` (`422 Unprocessable Content`). | `REQ-R07` · `contrato-api.md` §4 | Definida (`422` en §4; clave JSON de error `POR CONFIRMAR`) |
| **RG-API-17** | La limpieza de las cajas de texto tras registro exitoso pertenece solo a la UI. | `REQ-R06` · `contrato-api.md` §4 | **No aplica a API** (excluida) |

---

## 3. Preguntas abiertas del contrato (`P-API`)

| ID | Pregunta | Origen | Qué bloquea hasta resolverse |
|---|---|---|---|
| **P-API-1** | ¿Cuáles son las claves exactas del JSON de entrada (`Qué envía`) para `POST /api/register` (ej. `name`, `email`, `password`, `age`) y qué tipo espera `age` (número o texto)? | `docs/contrato-api.md` §4 (no incluye fila `Qué envía`; solo muestra `name`, `email`, `age` en la respuesta) | El body exacto de la petición en todos los tests de `tests/api/`. |
| **P-API-2** | Para `REQ-R07` (email ya registrado) ya quedó definido el status **`422` (`422 Unprocessable Content`)**. ¿Qué clave JSON de error (`error` vs `message`) devuelve en `422`, y qué status/JSON devuelve en las validaciones fallidas (`REQ-R01`–`REQ-R05`)? | `docs/contrato-api.md` §4 (`201` y `422` para correo ya registrado) | El campo JSON del mensaje en `422` y las aserciones de status para los negativos de validación (`REQ-R01`–`REQ-R05`). |
| **P-API-3** | Para campos obligatorios (`REQ-R01`): ¿se valida cadena vacía `""`, clave ausente en JSON o ambos? Y al enviar los 4 vacíos o `{}` (`C25`), ¿devuelve un único mensaje de error o un listado de los 4 errores? | `REQ-R01` · `casos-registro.md` C13–C16, C25 | El payload exacto de `API-13`–`API-16` y lo esperado en `API-25`. |
| **P-API-4** | En `REQ-R02` («El nombre debe tener entre 2 y 50 caracteres»), ¿los extremos `2` y `50` devuelven `201` (inclusive) o rechazo (exclusivo)? | `REQ-R02` · `casos-registro.md` P1 (`C20`, `C21`) | El status esperado de `API-20` y `API-21`. |
| **P-API-5** | Las reglas definidas por QA para UI (`C11` edad decimal `25.5`, `C12` edad negativa `-18`, `C23` nombre iniciando con espacio `" Ana García"`): ¿las valida también el backend en `/api/register` y con qué status/mensaje? | `casos-registro.md` §3 (`P1`, `P4`) · `SIN FRAGMENTO` en `HU-registro.md` | Si `API-11`, `API-12` y `API-23` se implementan en `tests/api/` o quedan solo en UI/pendientes. |
| **P-API-6** | Para `API-02` (`REQ-R07`): ¿`ana.garcia@ejemplo.com` ya existe en `https://academia-sin-humo.vercel.app`, o el test debe crear primero un usuario único (`201`) y luego repetir el `POST` con ese mismo email? | `casos-registro.md` P6 · `REQ-R07` | La precondición repetible del test de email duplicado. |

---

## 4. Riesgos de API (`R-API`)

| ID | Qué podría salir mal en el backend | Por qué duele | Nivel |
|---|---|---|---|
| **R1** | `POST /api/register` falla o devuelve otro status/estructura cuando los datos son válidos | Es la puerta de entrada: sin registro exitoso nadie llega al login ni a los cursos (`HU-registro.md`, Notas del equipo). | **ALTO** |
| **R2** | `POST /api/register` permite registrar un email que ya existe (`REQ-R07`) | Duplica o colisiona cuentas existentes aun saltándose la UI. | **ALTO** |
| **R3** | `POST /api/register` acepta contraseñas fuera de 8–64 caracteres (`REQ-R04`) | Permite cuentas con contraseñas débiles o fuera de política si alguien invoca el endpoint directo. | **ALTO** |
| **R4** | `POST /api/register` acepta edades fuera de 16–99 (`REQ-R05`) o datos no enteros/negativos | Permite registrar menores de edad o datos inválidos saltándose el `<input type="number">`. | **MEDIO** |
| **R5** | `POST /api/register` acepta campos obligatorios faltantes (`REQ-R01`), email sin formato (`REQ-R03`) o nombre fuera de 2–50 (`REQ-R02`) | Persiste cuentas incompletas o inutilizables en el sistema. | **MEDIO** |
| **R6** | Limpieza del formulario en pantalla (`REQ-R06`) | Riesgo de exposición visual en UI (`casos-registro.md` R6), **no aplicable** a la capa HTTP/API. | **MEDIO (solo UI)** |

---

## 5. Casos de prueba para API (`API-01` a `API-28`, trazados a `C01`–`C28`)

> Numerados por riesgo (`R1` a `R6`) manteniendo correspondencia directa con `docs/casos-registro.md` §5.
> En los payloads de abajo, las claves `{ name, email, password, age }` son **referenciales** hasta confirmar `P-API-1`.

| # API | Caso base | Escenario | Método y ruta | Payload / Datos | Resultado y status esperado | ¿Se automatiza en API? | Fuente · REQ · «fragmento» | Riesgo |
|---|---|---|---|---|---|---|---|---|
| **API-01** | C01 | Registro exitoso con datos válidos y email único | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `25` | Status **`201`** · JSON `{"message": "Registro exitoso", "user": {"name": "Carlos Méndez", "email": "<único>", "age": ...}}` (sin exponer `password`). | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`, `{"message": "Registro exitoso","user": ...}`) · `REQ-R01..R05, R07` | R1 |
| **API-02** | C02 | Email ya existente en el sistema | `POST /api/register` | `name`: `"Ana García"`, `email`: `"ana.garcia@ejemplo.com"` *(o email recién creado, `P-API-6`)*, `password`: `"ClaveSegura2026"`, `age`: `25` | Status **`422`** (`422 Unprocessable Content`) · clave JSON del mensaje de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"Este email ya está registrado"`. | **SÍ — Automatizable hoy** *(status `422` definido; confirmar `P-API-1`, `P-API-6`)* | `contrato-api.md` §4 (`422` correo ya registrado) · `HU-registro.md` `CA7 · REQ-R07` · «No se puede registrar un email que ya existe en el sistema.» | R2 |
| **API-03** | C03 | Contraseña con 7 caracteres (`8 − 1`) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api03@ejemplo.com"`, `password`: `"1234567"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"La contraseña debe tener al menos 8 caracteres"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA4 · REQ-R04` · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» | R3 |
| **API-04** | C04 | Contraseña con 8 caracteres (mínimo inclusive) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: único por corrida, `password`: `"12345678"`, `age`: `25` | Status **`201`** · `message: "Registro exitoso"` y `user` devuelto. | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`) · `HU-registro.md` `CA4 · REQ-R04` · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» | R3 |
| **API-05** | C05 | Contraseña con 64 caracteres (máximo inclusive) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: único por corrida, `password`: `"a".repeat(64)`, `age`: `25` | Status **`201`** · `message: "Registro exitoso"` y `user` devuelto. | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`) · `HU-registro.md` `CA4 · REQ-R04` · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» | R3 |
| **API-06** | C06 | Contraseña con 65 caracteres (`64 + 1`) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api06@ejemplo.com"`, `password`: `"a".repeat(65)`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"La contraseña no puede tener más de 64 caracteres"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA4 · REQ-R04` · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» | R3 |
| **API-07** | C07 | Edad igual a 15 (`16 − 1`) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api07@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `15` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"Debes tener al menos 16 años"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA5 · REQ-R05` · «La edad debe estar entre 16 y 99 (inclusive).» | R4 |
| **API-08** | C08 | Edad igual a 16 (mínimo inclusive) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `16` | Status **`201`** · `message: "Registro exitoso"` y `user` devuelto. | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`) · `HU-registro.md` `CA5 · REQ-R05` · «La edad debe estar entre 16 y 99 (inclusive).» | R4 |
| **API-09** | C09 | Edad igual a 99 (máximo inclusive) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `99` | Status **`201`** · `message: "Registro exitoso"` y `user` devuelto. | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`) · `HU-registro.md` `CA5 · REQ-R05` · «La edad debe estar entre 16 y 99 (inclusive).» | R4 |
| **API-10** | C10 | Edad igual a 100 (`99 + 1`) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api10@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `100` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"La edad máxima es 99"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA5 · REQ-R05` · «La edad debe estar entre 16 y 99 (inclusive).» | R4 |
| **API-11** | C11 | Edad con valor decimal (`25.5`) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api11@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25.5` | `POR CONFIRMAR (P-API-5, P-API-2)` — confirmar si la API rechaza decimales o solo la UI. | **CONDICIONADO** *(definir `P-API-5` y `P-API-2`)* | `casos-registro.md` §3 (`P4`) · `HU-registro.md` `CA5 · REQ-R05` | R4 |
| **API-12** | C12 | Edad con valor negativo (`-18`) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api12@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `-18` | Rechazo esperado (`-18 < 16` en `REQ-R05`); status y mensaje exacto `POR CONFIRMAR (P-API-5, P-API-2)`. | **CONDICIONADO** *(definir `P-API-5` y `P-API-2`)* | `HU-registro.md` `CA5 · REQ-R05` · «La edad debe estar entre 16 y 99 (inclusive).» + `P4` | R4 |
| **API-13** | C13 | Falta campo obligatorio `name` (`""` o clave ausente) | `POST /api/register` | `name`: `""` *(o ausente, `P-API-3`)*, `email`: `"api13@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2, P-API-3)`. | **SÍ — Automatizable** *(pendiente `P-API-2`, `P-API-3`)* | `HU-registro.md` `CA1 · REQ-R01` · «El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.» | R5 |
| **API-14** | C14 | Falta campo obligatorio `email` (`""` o clave ausente) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `""` *(o ausente, `P-API-3`)*, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2, P-API-3)`. | **SÍ — Automatizable** *(pendiente `P-API-2`, `P-API-3`)* | `HU-registro.md` `CA1 · REQ-R01` · «Los cuatro campos son obligatorios.» | R5 |
| **API-15** | C15 | Falta campo obligatorio `password` (`""` o clave ausente) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api15@ejemplo.com"`, `password`: `""` *(o ausente, `P-API-3`)*, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2, P-API-3)`. | **SÍ — Automatizable** *(pendiente `P-API-2`, `P-API-3`)* | `HU-registro.md` `CA1 · REQ-R01` · «Los cuatro campos son obligatorios.» | R5 |
| **API-16** | C16 | Falta campo obligatorio `age` (`""` o clave ausente) | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"api16@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `""` *(o ausente, `P-API-3`)* | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2, P-API-3)` · mensaje de referencia HU: `"La edad es obligatoria"`. | **SÍ — Automatizable** *(pendiente `P-API-2`, `P-API-3`)* | `HU-registro.md` `CA1 · REQ-R01` · «Los cuatro campos son obligatorios.» · `CA5 · REQ-R05` | R5 |
| **API-17** | C17 | `email` sin `@` | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"carlosejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"El email no tiene un formato válido"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA3 · REQ-R03` · «El email debe tener formato válido: debe contener un `@` seguido de un dominio con punto.» | R5 |
| **API-18** | C18 | `email` con `@` sin dominio con punto | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"carlos@ejemplo"`, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"El email no tiene un formato válido"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA3 · REQ-R03` · «debe contener un `@` seguido de un dominio con punto.» | R5 |
| **API-19** | C19 | `name` con 1 carácter (`2 − 1`) | `POST /api/register` | `name`: `"A"`, `email`: `"api19@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"El nombre debe tener entre 2 y 50 caracteres"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA2 · REQ-R02` · «El nombre debe tener entre 2 y 50 caracteres.» | R5 |
| **API-20** | C20 | `name` con 2 caracteres (borde inferior) | `POST /api/register` | `name`: `"Ab"`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `25` | `POR CONFIRMAR (P-API-4)` — si `2` es inclusive, status `201`; si es exclusivo, rechazo (`P-API-2`). | **CONDICIONADO** *(resolver `P-API-4`)* | `HU-registro.md` `CA2 · REQ-R02` · «El nombre debe tener entre 2 y 50 caracteres.» | R5 |
| **API-21** | C21 | `name` con 50 caracteres (borde superior) | `POST /api/register` | `name`: `"A" + "b".repeat(49)`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `25` | `POR CONFIRMAR (P-API-4)` — si `50` es inclusive, status `201`; si es exclusivo, rechazo (`P-API-2`). | **CONDICIONADO** *(resolver `P-API-4`)* | `HU-registro.md` `CA2 · REQ-R02` · «El nombre debe tener entre 2 y 50 caracteres.» | R5 |
| **API-22** | C22 | `name` con 51 caracteres (`50 + 1`) | `POST /api/register` | `name`: `"A" + "b".repeat(50)`, `email`: `"api22@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"El nombre debe tener entre 2 y 50 caracteres"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA2 · REQ-R02` · «El nombre debe tener entre 2 y 50 caracteres.» | R5 |
| **API-23** | C23 | `name` iniciando con espacio | `POST /api/register` | `name`: `" Ana García"`, `email`: `"api23@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25` | `POR CONFIRMAR (P-API-5, P-API-2)` — confirmar si el backend rechaza o hace `trim`. | **CONDICIONADO** *(definir `P-API-5` y `P-API-2`)* | `casos-registro.md` §3 (`P1`) · `HU-registro.md` `CA2 · REQ-R02` | R5 |
| **API-24** | C24 | Limpieza completa de cajas de texto tras registro exitoso | *(Solo UI)* | *(No aplica a HTTP)* | Comportamiento visual de los `<input>` del navegador tras el registro. | **NO — Solo UI (no aplica a API)** | `HU-registro.md` `CA6 · REQ-R06` · `contrato-api.md` §4 («validar que las cajas de texto queden vacias») | R6 |
| **API-25** | C25 | Envío con los 4 campos vacíos o body `{}` simultáneamente | `POST /api/register` | `{}` o los 4 campos `""` | Rechazo de registro · confirmar si devuelve 1 error o 4 errores y su status (`P-API-3`, `P-API-2`). | **CONDICIONADO** *(definir `P-API-3` y `P-API-2`)* | `HU-registro.md` `CA1 · REQ-R01` · «Los cuatro campos son obligatorios.» | R5 |
| **API-26** | C26 | `email` sin caracteres antes del `@` | `POST /api/register` | `name`: `"Carlos Méndez"`, `email`: `"@ejemplo.com"`, `password`: `"ClaveSegura2026"`, `age`: `25` | Rechazo de registro · status y JSON de error `POR CONFIRMAR (P-API-2)` · mensaje de referencia HU: `"El email no tiene un formato válido"`. | **SÍ — Automatizable** *(pendiente `P-API-2`)* | `HU-registro.md` `CA3 · REQ-R03` · «El email debe tener formato válido: debe contener un `@` seguido de un dominio con punto.» | R5 |
| **API-27** | C27 | `name` con 3 caracteres (límite interior válido) | `POST /api/register` | `name`: `"Ana"`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `25` | Status **`201`** · `message: "Registro exitoso"` y `user` devuelto. | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`) · `HU-registro.md` `CA2 · REQ-R02` · «El nombre debe tener entre 2 y 50 caracteres.» | R5 |
| **API-28** | C28 | `name` con 49 caracteres (límite interior válido) | `POST /api/register` | `name`: `"A" + "b".repeat(48)`, `email`: único por corrida, `password`: `"ClaveSegura2026"`, `age`: `25` | Status **`201`** · `message: "Registro exitoso"` y `user` devuelto. | **SÍ — Automatizable hoy** *(confirmar `P-API-1`)* | `contrato-api.md` §4 (`201`) · `HU-registro.md` `CA2 · REQ-R02` · «El nombre debe tener entre 2 y 50 caracteres.» | R5 |

---

## 6. Resumen: qué se automatiza en API y qué no

| Clasificación | Cantidad | Casos | Motivo / qué falta para escribir el test |
|---|---:|---|---|
| **SÍ — Automatizables con status ya definido en `§4` (`201` / `422`)** | **8** | `API-01`, `API-02` (`422`), `API-04`, `API-05`, `API-08`, `API-09`, `API-27`, `API-28` | Ya tienen status definido en `docs/contrato-api.md` §4 (`201` en exitosos y `422` en correo ya registrado); falta únicamente confirmar `P-API-1` (claves exactas del request JSON) y la clave JSON del error en `422`. |
| **SÍ — Automatizables (pendientes de status de validación en contrato)** | **13** | `API-03`, `API-06`, `API-07`, `API-10`, `API-13`, `API-14`, `API-15`, `API-16`, `API-17`, `API-18`, `API-19`, `API-22`, `API-26` | Cubren los rechazos de validación del backend (`REQ-R01`–`REQ-R05`), pero falta documentar en `contrato-api.md` §4 su status esperado y campo de error JSON (`P-API-2`). |
| **CONDICIONADOS — Pendientes de definición de negocio/API** | **6** | `API-11`, `API-12`, `API-20`, `API-21`, `API-23`, `API-25` | Requieren resolver `P-API-3` (`{}`), `P-API-4` (`2`/`50` inclusive vs exclusivo) o `P-API-5` (decimales, negativos y espacio inicial en backend). |
| **NO — Solo UI (no automatizable en API)** | **1** | `API-24` (`C24`) | `REQ-R06` valida que las cajas de texto del formulario queden vacías; es una verificación de pantalla/DOM (ya cubierta en E2E). |
| **Total** | **28** | `API-01` a `API-28` | |

---

## 7. Cobertura por requerimiento (`REQ-R01` a `REQ-R07`) y Criterio de terminado

| Requerimiento | Casos de API | Observación |
|---|---|---|
| **REQ-R01** — cuatro campos obligatorios | `API-01`, `API-13`, `API-14`, `API-15`, `API-16`, `API-25` | `API-25` condicionado a `P-API-3`. |
| **REQ-R02** — nombre entre 2 y 50 caracteres | `API-01`, `API-19`, `API-20`, `API-21`, `API-22`, `API-23`, `API-27`, `API-28` | `API-20`, `API-21`, `API-23` condicionados a `P-API-4`/`P-API-5`. |
| **REQ-R03** — formato válido de email | `API-01`, `API-17`, `API-18`, `API-26` | |
| **REQ-R04** — contraseña entre 8 y 64 caracteres | `API-01`, `API-03`, `API-04`, `API-05`, `API-06` | |
| **REQ-R05** — edad entre 16 y 99 (inclusive) | `API-01`, `API-07`, `API-08`, `API-09`, `API-10`, `API-11`, `API-12`, `API-16` | `API-11`, `API-12` condicionados a `P-API-5`. |
| **REQ-R06** — limpieza de formulario tras registro | *(Excluido de API: `API-24` solo UI)* | Cubierto en `docs/casos-registro.md` (`C24`) y E2E. |
| **REQ-R07** — no registrar email existente | `API-01`, `API-02` | `API-02` requiere resolver `P-API-6` y `P-API-2`. |

### Criterio de terminado — verificación (para firmar por la QA)

- [x] Todos los casos (`C01`–`C28`) están mapeados y clasificados entre automatizables en API, condicionados y no aplicables a API.
- [x] Ningún status code negativo ni estructura de error no documentada en `docs/contrato-api.md` §4 fue inventada (quedan `POR CONFIRMAR`).
- [x] Cada caso cita su fuente (`contrato-api.md` §4 y/o `HU-registro.md` con su `REQ`).
- [ ] La QA revisó las preguntas abiertas `P-API-1` a `P-API-6` y firmó el campo **Responsable** arriba.

---

*Producido con reglas de `.agents/rules/criterio-qa.md` y `.agents/skills/generar-tests-api/SKILL.md` · qa-automation-portfolio · 2026-12-14*

