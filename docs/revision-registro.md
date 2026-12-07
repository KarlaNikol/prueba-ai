# Revisión — Casos de prueba · Registro de estudiante

> **Artefacto revisado:** sección 5 de `docs/casos-registro.md` — 24 casos (C01 a C24)
> **Fuentes:** `docs/HU-registro.md` (CA1–CA7, notas del equipo) + sección 3 de `docs/casos-registro.md` (preguntas abiertas y definiciones acordadas P1–P6)
> **Reglas aplicadas:** `.agents/rules/criterio-qa.md`
> **Skill:** `revisar-con-rubrica` (ejecutada en subagente independiente en contexto limpio)
> **Fecha:** 2026-12-06
> **Responsable de las decisiones:** QA dueña del repositorio

---

## 1. Puntajes

| Dimensión | Puntaje | En qué se apoya |
|---|---|---|
| **D1 · Trazabilidad** | **2** | Las 24 piezas citan `CA`, `REQ` y fragmentos de `docs/HU-registro.md`, pero `C13`, `C14` y `C15` citan `captura (Opción 2)` que no está en lo entregado; `C11`, `C12` y `C23` citan fragmentos de `CA5`/`CA2` que no respaldan la regla probada (y `P4` invoca `RG25`, inexistente en `HU-registro.md`); `C01` omite fragmentos de `CA2–CA5` y `CA7`, y `C04`, `C05`, `C08`, `C09`, `C20`, `C21`, `C24` usan el texto de `P5` sin citarlo. |
| **D2 · Cobertura** | **3** | Todos los requisitos de las fuentes entregadas (`REQ-R01` a `REQ-R07` / `CA1` a `CA7`) tienen al menos un caso asociado y el conjunto incluye casos negativos (`C02`, `C03`, `C06`, `C07`, `C10`, `C13`–`C19`, `C22`) y de valores límite (`C03`–`C10`, `C19`–`C22`), aunque persisten huecos concretos dentro de `CA1`, `CA2` y `CA3`. |
| **D3 · Claridad ejecutable** | **2** | La mayoría de los casos fija datos concretos y mensajes exactos, pero `C11`, `C12` y `C23` dejan el resultado observable en pantalla como `POR CONFIRMAR` (sin definir siquiera si `C11`/`C12` producen mensaje de error o bloqueo de entrada), `C20` y `C21` dejan dos resultados opuestos `POR CONFIRMAR`, y `C01`, `C04`, `C05`, `C08`, `C09` exigen «Se crea la cuenta» sin indicar cómo observar la creación más allá del mensaje. |
| **D4 · Honestidad sobre lo no verificable** | **1** | `C13`, `C14` y `C15` afirman textos exactos de error que no figuran en las fuentes entregadas; `C11`, `C12` y `C23` ingresan a la tabla afirmando rechazos cuya regla carece de fragmento en `HU-registro.md` (incumpliendo `criterio-qa.md` §5, y en `C12` ignorando que `-18 < 16` sí tiene mensaje en `CA5`); y `C02`, `C03`, `C06`, `C07`, `C10`, `C16`–`C19`, `C22` no señalan la contradicción con la línea 38 de `Notas del equipo`. |

**Total: 8 / 12**

---

## 2. Hallazgos

| # | Pieza citada | Dimensión | Qué encontré | Por qué importa |
|---|---|---|---|---|
| **H01** | `C13`, `C14`, `C15` | D1 · Trazabilidad | Citan `+ captura (Opción 2)` para justificar los mensajes `"El nombre es obligatorio"`, `"El email es obligatorio"` y `"La contraseña es obligatoria"`, pero esa captura no fue entregada y `P2` tampoco transcribe esos textos. | Una fuente citada que no aparece en lo entregado rompe la cadena de trazabilidad y no permite verificar si el caso reproduce lo especificado. |
| **H02** | `C11`, `C12` | D1 · Trazabilidad | Citan `CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» + definición P4`, pero `CA5` no menciona decimales ni enteros (en `C11`, `25.5` está dentro del rango 16–99) y `P4` declara `SIN FRAGMENTO` además de invocar `RG25`, identificador que no existe en `HU-registro.md` (`REQ-R01` a `REQ-R07`). | Citar un criterio cuyo texto no sustenta el caso y remitir a un requisito inexistente (`RG25`) oculta que la regla no proviene de la especificación entregada. |
| **H03** | `C23` | D1 · Trazabilidad | Cita `CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres.» + definición P1` para prohibir espacio inicial, aunque `CA2` no menciona espacios iniciales (`" Ana García"` tiene 11 caracteres). | Vincula a `REQ-R02` una restricción que ese fragmento no respalda, dificultando distinguir qué viene del requisito y qué de una suposición interna. |
| **H04** | `C01`, `C04`, `C05`, `C08`, `C09`, `C20`, `C21`, `C24` | D1 · Trazabilidad | `C01` enumera `CA1–CA5, CA7` y `REQ-R01` a `REQ-R05, REQ-R07` pero solo copia el fragmento de `CA1` y omite `P5` en la columna Fuente; `C04`, `C05`, `C08`, `C09`, `C20`, `C21` y `C24` esperan `"¡Registro exitoso! Tu cuenta ha sido creada."` sin citar `P5` en ninguna columna. | Si el mensaje de éxito cambia o se cuestiona, no queda rastro en esas filas de dónde salió el texto esperado ni qué fragmento respalda cada criterio citado en `C01`. |
| **H05** | `C11`, `C12`, `C23` | D3 · Claridad ejecutable | El resultado esperado deja el comportamiento observable en pantalla como `POR CONFIRMAR (P4)` o `POR CONFIRMAR (P1)`; en `C11` y `C12`, `P4` ni siquiera resuelve si aparece un mensaje de error o un bloqueo visual del campo. | Otra persona que ejecute estos casos hoy no sabe qué reacción o texto verificar en pantalla para decidir si el caso pasa o falla. |
| **H06** | `C20`, `C21` | D3 · Claridad ejecutable | Ambos casos dejan el resultado esperado bifurcado con `POR CONFIRMAR (P1)` entre registro exitoso o error de longitud. | Mientras no se resuelva `P1`, la ejecución de `C20` y `C21` queda abierta a interpretación y no produce un resultado único comparable. |
| **H07** | `C01`, `C04`, `C05`, `C08`, `C09` | D3 · Claridad ejecutable | Indican «Se crea la cuenta y se visualiza "¡Registro exitoso! Tu cuenta ha sido creada."» (y `C01` agrega `(no registrado)` en el email) sin especificar cómo comprobar que la cuenta quedó efectivamente creada ni precondición de limpieza si se reejecutan. | La parte «Se crea la cuenta» no es observable solo mirando el mensaje de confirmación si no se indica una verificación posterior (por ejemplo, intentar iniciar sesión o reintentar registro). |
| **H08** | `C13`, `C14`, `C15` | D4 · Honestidad | Presentan como resultados esperados firmes los textos `"El nombre es obligatorio"`, `"El email es obligatorio"` y `"La contraseña es obligatoria"`, pese a que `HU-registro.md` (`CA1`) y la Sección 3 (`P2`) no contienen ninguno de esos tres textos. | Afirma como verificables mensajes que no están respaldados por las fuentes entregadas, en lugar de marcarlos como `SIN FUENTE` o `POR CONFIRMAR`. |
| **H09** | `C11`, `C12`, `C23` | D4 · Honestidad | Entran a la tabla afirmando comportamientos de rechazo basados en definiciones sin fragmento en `HU-registro.md` (`P4` dice `SIN FRAGMENTO` y `P1` no tiene fragmento para espacio); además, en `C12` (`Edad: -18`), `-18 < 16`, por lo que `CA5` sí fija `"Debes tener al menos 16 años"` salvo que una regla no documentada (`RG25`) lo anule. | Incumple `.agents/rules/criterio-qa.md` §5 («Un caso sin fuente no es un caso...») y convierte decisiones sin respaldo de producto en restricciones del sistema. |
| **H10** | `C02`, `C03`, `C06`, `C07`, `C10`, `C16`, `C17`, `C18`, `C19`, `C22` | D4 · Honestidad | Afirman mensajes de error exactos tomados de la tabla `CA2–CA5` y `CA7` sin señalar ni marcar `POR CONFIRMAR` que la línea 38 de `Notas del equipo` en `docs/HU-registro.md` dice literalmente «Los textos de los mensajes de error todavía no están definidos por producto». | Oculta una contradicción abierta dentro de la propia historia fuente entre la tabla de criterios y las notas del equipo sobre si producto definió esos textos. |
| **H11** | `C01`, `C04`, `C05`, `C08`, `C09`, `C24` | D4 · Honestidad | Afirman el texto exacto `"¡Registro exitoso! Tu cuenta ha sido creada."` cuando `docs/HU-registro.md` (`CA6`) no define ningún mensaje de confirmación; solo `P5` lo atribuye a una definición de QA sin fuente de producto o contrato. | Presenta un texto definido internamente por QA como si formara parte del comportamiento esperado confirmado, sin marcar la ausencia de fuente de producto. |

---

## 3. Qué falta — cobertura

| # | Hueco | Fuente · fragmento |
|---|---|---|
| **F1** | Envío del formulario con los cuatro campos obligatorios vacíos simultáneamente (ninguna pieza prueba más de un campo vacío a la vez; `C13`–`C16` solo vacían un campo por vez). | `CA1` · `REQ-R01` · *«El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.»* |
| **F2** | Email sin caracteres antes del `@` (por ejemplo, empezando directamente en `@` seguido de dominio con punto). | `CA3` · `REQ-R03` + `P3` · *«El email debe tener formato válido: debe contener un `@` seguido de un dominio con punto. Mensaje a visualizar "El email no tiene un formato válido"»* |
| **F3** | Email que contiene `@` y un punto antes del `@`, pero cuyo dominio posterior al `@` no tiene punto (ninguna pieza comprueba la regla posicional «seguido de un dominio con punto» frente a un punto previo al `@`). | `CA3` · `REQ-R03` · *«debe contener un `@` seguido de un dominio con punto. Mensaje a visualizar "El email no tiene un formato válido"»* |
| **F4** | Límites interiores válidos de `Nombre completo` (`3` y `49` caracteres) en caso de que `P1` resuelva que `2` y `50` son exclusivos (hoy `C01` solo cubre 13 caracteres y `C20`/`C21` cubren `2` y `50` como `POR CONFIRMAR`). | `CA2` · `REQ-R02` + `P1` · *«El nombre debe tener entre 2 y 50 caracteres.»* |

---

## 4. Lo que no se pudo evaluar

| Qué | Por qué |
|---|---|
| `captura (Opción 2)` citada en `P2`, `C13`, `C14` y `C15`. | No fue entregada entre las fuentes al subagente juez. |
| Respaldo de producto o contrato para las definiciones de `P1` (espacio inicial), `P4` (decimales, negativos y `RG25`), `P5` (mensaje de éxito) y `P6` (`ana.garcia@ejemplo.com`). | En lo entregado al juez solo constan como definiciones en la Sección 3 sin requisito en `HU-registro.md`. |
| Qué fuente prevalece en la contradicción interna de `docs/HU-registro.md` (`Notas del equipo` línea 38 vs. `CA2–CA5`, `CA7`). | En el momento de la revisión la línea 38 aún indicaba textos no definidos. |
| Secciones 1, 2, 4, 6 y 7 de `docs/casos-registro.md` y comportamiento real del sistema bajo prueba. | Excluidas por la regla de aislamiento y fuera del alcance de esta rúbrica, que evalúa el artefacto contra sus fuentes y no ejecuta la aplicación. |

---

## 5. Decisiones de la QA

> Una fila por hallazgo y una por viñeta de «qué falta». Nada se modifica en el artefacto hasta que la decisión esté firmada aquí.

| ID | Tipo | Resumen | Decisión | Acción resultante |
|---|---|---|---|---|
| **H01** | hallazgo | `C13`–`C15` — cita de `captura (Opción 2)` no entregada al juez | `ACEPTO Y NO CORRIJO HOY` | La QA ratifica que los textos de `CA1` fueron tomados de la captura real de pantalla aportada en la sesión (Opción 2) y quedan cubiertos con esa definición. |
| **H02** | hallazgo | `C11`–`C12` — regla de decimales/negativos (`P4`) sin fragmento en `HU-registro.md` | `ACEPTO Y NO CORRIJO HOY` | La QA ratifica su definición previa en `P4` (solo números enteros positivos en `Edad`); se mantiene la cobertura con `C11` y `C12`. |
| **H03** | hallazgo | `C23` — restricción de espacio inicial sin fragmento en `CA2` | `ACEPTO Y NO CORRIJO HOY` | La QA ratifica su definición previa en `P1` (no permitir iniciar el nombre con espacio); se mantiene `C23`. |
| **H04** | hallazgo | `C01`, `C04`, `C05`, `C08`, `C09`, `C20`, `C21`, `C24` — cita de `P5` omitida en columna Fuente | `ACEPTO Y CORRIJO` | Se agrega `+ definición P5` en la columna `Fuente` de esas filas en `docs/casos-registro.md` para dejar trazado el origen del mensaje de éxito. |
| **H05** | hallazgo | `C11`, `C12`, `C23` — comportamiento exacto en pantalla marcado `POR CONFIRMAR` | `ACEPTO Y NO CORRIJO HOY` | Se mantienen `POR CONFIRMAR (P4)` y `POR CONFIRMAR (P1)` hasta verificar en ejecución o definición de producto el texto exacto de error. |
| **H06** | hallazgo | `C20`, `C21` — extremos `2` y `50` de `Nombre completo` bifurcados en `POR CONFIRMAR` | `ACEPTO Y NO CORRIJO HOY` | Se mantienen `C20` y `C21` con `POR CONFIRMAR (P1)` y se suman `C27` y `C28` (ver `F4`) para asegurar cobertura en el rango interior `3` y `49`. |
| **H07** | hallazgo | `C01`, `C04`, `C05`, `C08`, `C09` — verificación de creación de cuenta más allá del mensaje | `ACEPTO Y NO CORRIJO HOY` | La QA ratifica los criterios observables definidos en los casos actuales (el mensaje `"¡Registro exitoso! Tu cuenta ha sido creada."` + `C24` de limpieza). |
| **H08** | hallazgo | `C13`–`C15` — textos obligatorios de `CA1` no transcritos en `HU-registro.md` | `ACEPTO Y NO CORRIJO HOY` | Ratificado por la QA con base en la captura de pantalla (Opción 2). |
| **H09** | hallazgo | `C11`, `C12`, `C23` — reglas de QA sin fragmento en `HU-registro.md` | `ACEPTO Y NO CORRIJO HOY` | La QA ratifica que esas validaciones definidas en `P1` y `P4` permanecen cubiertas en el set de casos. |
| **H10** | hallazgo | Contradicción entre `CA2`–`CA5`, `CA7` y línea 38 de `Notas del equipo` | `ACEPTO Y CORRIJO` | Resuelto por la QA actualizando la línea 38 de `docs/HU-registro.md` a: *«Se definieron los textos de los mensajes de error.»*, y actualizando la nota en `P2` de `docs/casos-registro.md`. |
| **H11** | hallazgo | Texto de éxito de `P5` no definido en `CA6` de `HU-registro.md` | `ACEPTO Y NO CORRIJO HOY` | Ratificado por la QA como definición acordada en `P5` y trazado en `Fuente` (ver `H04`). |
| **F1** | cobertura | Envío con los cuatro campos obligatorios vacíos simultáneamente | `ACEPTO Y CORRIJO` | Se agrega el caso nuevo **`C25`** en `docs/casos-registro.md` probando los 4 campos vacíos a la vez. |
| **F2** | cobertura | Email sin caracteres antes del `@` (ej. `@ejemplo.com`) | `ACEPTO Y CORRIJO` | Se agrega el caso nuevo **`C26`** en `docs/casos-registro.md`. |
| **F3** | cobertura | Email con punto antes del `@` y dominio sin punto | `RECHAZO` | La QA descarta `F3` porque no aplica como caso válido para esta cobertura (`C18` ya cubre el dominio sin punto tras el `@`). |
| **F4** | cobertura | Límites interiores válidos de `Nombre completo` (`3` y `49` caracteres) | `ACEPTO Y CORRIJO` | Se agregan los casos nuevos **`C27`** (3 caracteres) y **`C28`** (49 caracteres) en `docs/casos-registro.md`. |

---

*Revisión producida con `revisar-con-rubrica` · qa-automation-portfolio · 2026-12-06*

