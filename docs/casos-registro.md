# Casos de prueba — Registro de estudiante · Academia sin Humo

**Sistema bajo prueba:** `https://playground.calidadsinhumo.com/registro`
**Historia:** `docs/HU-registro.md` (HU-REG-01, criterios CA1 a CA7)
**Especificación:** `https://playground.calidadsinhumo.com/documentacion`, módulo 1 (REQ-R01 a REQ-R07)
**Fecha:** 2026-12-06
**Responsable:** QA dueña del repositorio

> Derivado capa por capa con la skill `derivar-casos-de-hu` y revisado en cada gate con la QA.
> Reglas aplicadas: `.agents/rules/criterio-qa.md`.

---

## 1. Contexto

| | |
|---|---|
| **Objetivo** | Que una persona interesada en los cursos de la academia cree su cuenta con sus datos básicos para poder iniciar sesión e inscribirse en los cursos. |
| **Quién lo usa** | Persona interesada en los cursos de la academia. |
| **Camino feliz** | Ingresa a `/registro` → completa `Nombre completo`, `Email`, `Contraseña` y `Edad` cumpliendo las reglas (`CA1`–`CA5`) → pulsa el botón `Crear cuenta` → se muestra `"¡Registro exitoso! Tu cuenta ha sido creada."` y el formulario se limpia completamente (`CA6`). |
| **Qué entra** | `Nombre completo`, `Email`, `Contraseña` y `Edad` (`CA1`). |
| **Qué sale** | Tras registro exitoso: mensaje `"¡Registro exitoso! Tu cuenta ha sido creada."` y formulario limpio (`CA6`). Ante datos faltantes, fuera de regla o email ya existente (`CA1`–`CA5`, `CA7`): rechazo del registro mostrando el mensaje de validación correspondiente. |

---

## 2. Reglas

| ID | Regla (una condición comprobable) | Sale de | Nota |
|---|---|---|---|
| **RG1** | Sin `Nombre completo`, no se completa el registro y se muestra `"El nombre es obligatorio"`. | CA1 (`REQ-R01`) | texto según captura aprobada (Opción 2) |
| **RG2** | Sin `Email`, no se completa el registro y se muestra `"El email es obligatorio"`. | CA1 (`REQ-R01`) | texto según captura aprobada (Opción 2) |
| **RG3** | Sin `Contraseña`, no se completa el registro y se muestra `"La contraseña es obligatoria"`. | CA1 (`REQ-R01`) | texto según captura aprobada (Opción 2) |
| **RG4** | Sin `Edad`, no se completa el registro y se muestra `"La edad es obligatoria"`. | CA1 (`REQ-R01`) · CA5 (`REQ-R05`) | |
| **RG5** | El `Nombre completo` debe tener como mínimo 2 caracteres (con menos de 2, no se permite el registro y se muestra `"El nombre debe tener entre 2 y 50 caracteres"`). | CA2 (`REQ-R02`) | extremo `2` por confirmar en `P1` |
| **RG6** | El `Nombre completo` debe tener como máximo 50 caracteres (con más de 50, no se permite el registro y se muestra `"El nombre debe tener entre 2 y 50 caracteres"`). | CA2 (`REQ-R02`) | extremo `50` por confirmar en `P1` |
| **RG7** | El `Email` debe contener un `@` (sin `@`, no se permite el registro y se muestra `"El email no tiene un formato válido"`). | CA3 (`REQ-R03`) | |
| **RG8** | Después del `@`, el `Email` debe tener un dominio con punto `.` (sin dominio con punto tras el `@`, no se permite el registro y se muestra `"El email no tiene un formato válido"`). | CA3 (`REQ-R03`) | |
| **RG9** | La `Contraseña` debe tener al menos 8 caracteres (inclusive); con menos de 8, se muestra `"La contraseña debe tener al menos 8 caracteres"`. | CA4 (`REQ-R04`) | |
| **RG10** | La `Contraseña` debe tener como máximo 64 caracteres (inclusive); si supera los 64, se muestra `"La contraseña no puede tener más de 64 caracteres"`. | CA4 (`REQ-R04`) | |
| **RG11** | La `Edad` debe ser mayor o igual a 16 (inclusive); si es menor de 16, se muestra `"Debes tener al menos 16 años"`. | CA5 (`REQ-R05`) | |
| **RG12** | La `Edad` debe ser menor o igual a 99 (inclusive); si es mayor de 99, se muestra `"La edad máxima es 99"`. | CA5 (`REQ-R05`) | |
| **RG13** | Con los cuatro datos válidos y un email no registrado, al pulsar `Crear cuenta` el registro es exitoso y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA1–CA5, CA7 + definición P5 | `(implícita)` · mensaje según definición QA |
| **RG14** | Tras un registro exitoso, los cuatro campos del formulario se limpian completamente. | CA6 (`REQ-R06`) | |
| **RG15** | Si el `Email` ya existe en el sistema, no se permite el registro y se muestra `"Este email ya está registrado"`. | CA7 (`REQ-R07`) | |
| **RG16** | Con una `Contraseña` de **7** caracteres, no se permite el registro. | CA4 (`REQ-R04`) | caso borde (8 − 1) |
| **RG17** | Con una `Contraseña` de **8** caracteres, la contraseña es válida. | CA4 (`REQ-R04`) | caso borde (mínimo inclusive) |
| **RG18** | Con una `Contraseña` de **64** caracteres, la contraseña es válida. | CA4 (`REQ-R04`) | caso borde (máximo inclusive) |
| **RG19** | Con una `Contraseña` de **65** caracteres, no se permite el registro. | CA4 (`REQ-R04`) | caso borde (64 + 1) |
| **RG20** | Con una `Edad` de **15**, no se permite el registro. | CA5 (`REQ-R05`) | caso borde (16 − 1) |
| **RG21** | Con una `Edad` de **16**, la edad es válida. | CA5 (`REQ-R05`) | caso borde (mínimo inclusive) |
| **RG22** | Con una `Edad` de **99**, la edad es válida. | CA5 (`REQ-R05`) | caso borde (máximo inclusive) |
| **RG23** | Con una `Edad` de **100**, no se permite el registro. | CA5 (`REQ-R05`) | caso borde (99 + 1) |
| **RG24** | El `Nombre completo` no puede iniciar con espacio. | CA2 (`REQ-R02`) + definición P1 | |
| **RG25** | La `Edad` solo acepta números enteros positivos (no permite valores decimales ni negativos). | CA5 (`REQ-R05`) + definición P4 | |

---

## 3. Preguntas abiertas y definiciones acordadas

| ID | Pregunta / Definición | Fragmento / origen | Estado y qué deja sin resolver |
|---|---|---|---|
| **P1** | En `Nombre completo`: (a) ¿los extremos **2** y **50** caracteres son inclusive o exclusive? (b) ¿Qué mensaje exacto se muestra cuando el nombre inicia con espacio? *(Definición acordada: no se permite iniciar con espacio en el nombre).* | CA2: «El nombre debe tener entre 2 y 50 caracteres.» + definición QA | **Parcialmente abierta:** los casos de bordes `2` y `50` (C20, C21) y el texto del error de espacio inicial (C23) quedan `POR CONFIRMAR`. |
| **P2** | Textos de mensajes de error para validación y duplicado. | CA1 (captura Opción 2) + CA2, CA3, CA4, CA5, CA7 en `docs/HU-registro.md` | **Resuelta:** todos los mensajes quedaron definidos por la QA en `HU-registro.md` (línea 38 actualizada a *«Se definieron los textos de los mensajes de error.»*) y captura (`CA1`). |
| **P3** | Validación de formato de `Email` (si requiere carácter antes de `@`, etc.). | CA3: «El email debe tener formato válido: debe contener un `@` seguido de un dominio con punto.» | **Resuelta por la QA:** se aplica la validación definida en `CA3`. |
| **P4** | En `Edad`: no se permiten valores decimales ni negativos (solo números enteros). ¿Qué mensaje de error o bloqueo visual ocurre en pantalla si se ingresan decimales o negativos? | CA5: «La edad debe estar entre 16 y 99 (inclusive).» + `SIN FRAGMENTO` + definición QA | **Parcialmente abierta:** definida la regla de rechazo (RG25); el texto o reacción exacta en pantalla (C11, C12) queda `POR CONFIRMAR`. |
| **P5** | Mensaje de confirmación tras registro exitoso. | CA6: «Tras un registro exitoso, el formulario se limpia completamente.» + definición QA | **Resuelta por la QA:** se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. |
| **P6** | Dato preexistente para probar email duplicado (`CA7`). | CA7: «No se puede registrar un email que ya existe en el sistema.» + definición QA | **Resuelta por la QA:** usar `ana.garcia@ejemplo.com`. |

---

## 4. Riesgos

| ID | Qué podría salir mal | Por qué duele | Nivel |
|---|---|---|---|
| **R1** | El registro con datos válidos falla o no crea la cuenta | Es la puerta de entrada: si falla, nadie llega al login ni a los cursos (`Notas del equipo`). | **ALTO** |
| **R2** | Se permite registrar un email que ya existe en el sistema (`CA7`) | Permite duplicar o colisionar cuentas de estudiantes ya registradas. | **ALTO** |
| **R3** | Se acepta una contraseña fuera de rango (< 8 o > 64 caracteres) (`CA4`) | Permite crear cuentas con contraseñas débiles o fuera de la política definida. | **ALTO** |
| **R4** | Se acepta una edad fuera de rango (< 16 o > 99), decimal o negativa (`CA5` + RG25) | Permite registrar personas fuera del rango de edad permitido o con datos inválidos. | **MEDIO** |
| **R5** | Se permite enviar el registro con campos obligatorios vacíos (`CA1`), email inválido (`CA3`) o nombre inválido (`CA2` / RG24) | Guarda cuentas incompletas o con datos inutilizables para iniciar sesión después. | **MEDIO** |
| **R6** | Tras un registro exitoso, el formulario no se limpia completamente (`CA6`) | Quedan datos ingresados (incluida la contraseña) expuestos en los campos después de crear la cuenta. | **MEDIO** |

---

## 5. Casos

> Numerados por riesgo: el primero es el que más duele si falla.

| # | Caso | Datos | Resultado esperado | Fuente · CA · REQ · «fragmento» | Técnica | Riesgo |
|---|---|---|---|---|---|---|
| **C01** | Registro exitoso con datos válidos | `Nombre completo`: `Carlos Méndez` · `Email`: `carlos.mendez.nuevo@ejemplo.com` (no registrado) · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | Se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."` (definición P5). | CA1–CA5, CA7 · REQ-R01 a REQ-R05, REQ-R07 · «El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.» + definición P5 | partición · válida | R1 |
| **C02** | Email ya existente en el sistema | `Nombre completo`: `Ana García` · `Email`: `ana.garcia@ejemplo.com` (existente, P6) · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"Este email ya está registrado"`. | CA7 · REQ-R07 · «No se puede registrar un email que ya existe en el sistema. Mensaje a visualizar "Este email ya está registrado"» | partición · inválida | R2 |
| **C03** | Contraseña con 7 caracteres | `Nombre completo`: `Carlos Méndez` · `Email`: `c03.test@ejemplo.com` · `Contraseña`: `1234567` (7 caracteres) · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"La contraseña debe tener al menos 8 caracteres"`. | CA4 · REQ-R04 · «La contraseña debe tener entre 8 y 64 caracteres (inclusive). Mensaje a visualizar si la contraseña es menor a 8 caracteres"La contraseña debe tener al menos 8 caracteres"» | valor límite · 8 − 1 (7) | R3 |
| **C04** | Contraseña con 8 caracteres | `Nombre completo`: `Carlos Méndez` · `Email`: `c04.test@ejemplo.com` · `Contraseña`: `12345678` (8 caracteres) · `Edad`: `25` · pulsar `Crear cuenta` | Contraseña aceptada; se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA4 · REQ-R04 · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» + definición P5 | valor límite · 8 | R3 |
| **C05** | Contraseña con 64 caracteres | `Nombre completo`: `Carlos Méndez` · `Email`: `c05.test@ejemplo.com` · `Contraseña`: cadena de 64 caracteres (ej. `a` repetido 64 veces) · `Edad`: `25` · pulsar `Crear cuenta` | Contraseña aceptada; se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA4 · REQ-R04 · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» + definición P5 | valor límite · 64 | R3 |
| **C06** | Contraseña con 65 caracteres | `Nombre completo`: `Carlos Méndez` · `Email`: `c06.test@ejemplo.com` · `Contraseña`: cadena de 65 caracteres (ej. `a` repetido 65 veces) · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"La contraseña no puede tener más de 64 caracteres"`. | CA4 · REQ-R04 · «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» · «Mensaje a visualizar si la contraseña supera los 64 caracteres "La contraseña no puede tener más de 64 caracteres"» | valor límite · 64 + 1 (65) | R3 |
| **C07** | Edad igual a 15 | `Nombre completo`: `Carlos Méndez` · `Email`: `c07.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `15` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"Debes tener al menos 16 años"`. | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» · «Mensaje a visualizar si es menor de 16 años "Debes tener al menos 16 años"» | valor límite · 16 − 1 (15) | R4 |
| **C08** | Edad igual a 16 | `Nombre completo`: `Carlos Méndez` · `Email`: `c08.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `16` · pulsar `Crear cuenta` | Edad aceptada; se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» + definición P5 | valor límite · 16 | R4 |
| **C09** | Edad igual a 99 | `Nombre completo`: `Carlos Méndez` · `Email`: `c09.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `99` · pulsar `Crear cuenta` | Edad aceptada; se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» + definición P5 | valor límite · 99 | R4 |
| **C10** | Edad igual a 100 | `Nombre completo`: `Carlos Méndez` · `Email`: `c10.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `100` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"La edad máxima es 99"`. | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» · «Mensaje a visualizar si es mayor de 99 años "La edad máxima es 99"» | valor límite · 99 + 1 (100) | R4 |
| **C11** | Edad con valor decimal | `Nombre completo`: `Carlos Méndez` · `Email`: `c11.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25.5` · pulsar `Crear cuenta` | No se permite registrar un valor decimal (solo enteros, P4); mensaje de error en pantalla: `POR CONFIRMAR (P4)`. | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» + definición P4 | partición · inválida | R4 |
| **C12** | Edad con valor negativo | `Nombre completo`: `Carlos Méndez` · `Email`: `c12.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `-18` · pulsar `Crear cuenta` | No se permite registrar un valor negativo (solo enteros positivos, P4); mensaje exacto en pantalla: `POR CONFIRMAR (P4)`. | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» + definición P4 | partición · inválida | R4 |
| **C13** | `Nombre completo` vacío | `Nombre completo`: *(vacío)* · `Email`: `c13.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se completa el registro y se visualiza `"El nombre es obligatorio"` (captura aprobada en Opción 2). | CA1 · REQ-R01 · «El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.» + captura (Opción 2) | partición · inválida | R5 |
| **C14** | `Email` vacío | `Nombre completo`: `Carlos Méndez` · `Email`: *(vacío)* · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se completa el registro y se visualiza `"El email es obligatorio"` (captura aprobada en Opción 2). | CA1 · REQ-R01 · «El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.» + captura (Opción 2) | partición · inválida | R5 |
| **C15** | `Contraseña` vacía | `Nombre completo`: `Carlos Méndez` · `Email`: `c15.test@ejemplo.com` · `Contraseña`: *(vacía)* · `Edad`: `25` · pulsar `Crear cuenta` | No se completa el registro y se visualiza `"La contraseña es obligatoria"` (captura aprobada en Opción 2). | CA1 · REQ-R01 · «El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.» + captura (Opción 2) | partición · inválida | R5 |
| **C16** | `Edad` vacía | `Nombre completo`: `Carlos Méndez` · `Email`: `c16.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: *(vacía)* · pulsar `Crear cuenta` | No se completa el registro y se visualiza `"La edad es obligatoria"`. | CA1 · REQ-R01 · «Los cuatro campos son obligatorios.» · CA5 · REQ-R05 · «Mensaje a visualizar si no se ingresa edad "La edad es obligatoria"» | partición · inválida | R5 |
| **C17** | `Email` sin `@` | `Nombre completo`: `Carlos Méndez` · `Email`: `carlosejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"El email no tiene un formato válido"`. | CA3 · REQ-R03 · «El email debe tener formato válido: debe contener un `@` seguido de un dominio con punto. Mensaje a visualizar "El email no tiene un formato válido"» | partición · inválida | R5 |
| **C18** | `Email` con `@` sin dominio con punto | `Nombre completo`: `Carlos Méndez` · `Email`: `carlos@ejemplo` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"El email no tiene un formato válido"`. | CA3 · REQ-R03 · «debe contener un `@` seguido de un dominio con punto. Mensaje a visualizar "El email no tiene un formato válido"» | partición · inválida | R5 |
| **C19** | `Nombre completo` con 1 carácter | `Nombre completo`: `A` (1 carácter) · `Email`: `c19.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"El nombre debe tener entre 2 y 50 caracteres"`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres. Mensaje a visualizar "El nombre debe tener entre 2 y 50 caracteres"» | valor límite · 2 − 1 (1) | R5 |
| **C20** | `Nombre completo` con 2 caracteres | `Nombre completo`: `Ab` (2 caracteres) · `Email`: `c20.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | `POR CONFIRMAR (P1)` — si 2 es inclusive, registro exitoso (`"¡Registro exitoso! Tu cuenta ha sido creada."`); si es exclusivo, muestra `"El nombre debe tener entre 2 y 50 caracteres"`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres.» + definición P5 | valor límite · 2 | R5 |
| **C21** | `Nombre completo` con 50 caracteres | `Nombre completo`: cadena de 50 caracteres sin espacio inicial (ej. `A` seguido de 49 `b`) · `Email`: `c21.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | `POR CONFIRMAR (P1)` — si 50 es inclusive, registro exitoso (`"¡Registro exitoso! Tu cuenta ha sido creada."`); si es exclusivo, muestra `"El nombre debe tener entre 2 y 50 caracteres"`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres.» + definición P5 | valor límite · 50 | R5 |
| **C22** | `Nombre completo` con 51 caracteres | `Nombre completo`: cadena de 51 caracteres sin espacio inicial (ej. `A` seguido de 50 `b`) · `Email`: `c22.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"El nombre debe tener entre 2 y 50 caracteres"`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres. Mensaje a visualizar "El nombre debe tener entre 2 y 50 caracteres"» | valor límite · 50 + 1 (51) | R5 |
| **C23** | `Nombre completo` iniciando con espacio | `Nombre completo`: `" Ana García"` (inicia con espacio) · `Email`: `c23.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro (definición P1); mensaje exacto en pantalla: `POR CONFIRMAR (P1)`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres.» + definición P1 | partición · inválida | R5 |
| **C24** | Limpieza completa del formulario tras registro exitoso | Ejecutar registro exitoso con `Nombre completo`: `Laura Torres` · `Email`: `laura.torres.nueva@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `22` · pulsar `Crear cuenta` | Tras visualizar `"¡Registro exitoso! Tu cuenta ha sido creada."`, los 4 campos (`Nombre completo`, `Email`, `Contraseña`, `Edad`) quedan vacíos. | CA6 · REQ-R06 · «Tras un registro exitoso, el formulario se limpia completamente.» + definición P5 | partición · válida | R6 |
| **C25** | Envío con los cuatro campos obligatorios vacíos simultáneamente | `Nombre completo`: *(vacío)* · `Email`: *(vacío)* · `Contraseña`: *(vacía)* · `Edad`: *(vacía)* · pulsar `Crear cuenta` | No se completa el registro y se visualizan los cuatro mensajes de obligatoriedad: `"El nombre es obligatorio"`, `"El email es obligatorio"`, `"La contraseña es obligatoria"` y `"La edad es obligatoria"`. | CA1 · REQ-R01 · «El formulario pide nombre completo, email, contraseña y edad. Los cuatro campos son obligatorios.» + captura (Opción 2) · CA5 · REQ-R05 · «Mensaje a visualizar si no se ingresa edad "La edad es obligatoria"» | partición · inválida (todos vacíos) | R5 |
| **C26** | `Email` sin caracteres antes del `@` | `Nombre completo`: `Carlos Méndez` · `Email`: `@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | No se permite el registro y se visualiza `"El email no tiene un formato válido"`. | CA3 · REQ-R03 · «El email debe tener formato válido: debe contener un `@` seguido de un dominio con punto. Mensaje a visualizar "El email no tiene un formato válido"» + definición P3 | partición · inválida | R5 |
| **C27** | `Nombre completo` con 3 caracteres (límite interior válido) | `Nombre completo`: `Ana` (3 caracteres) · `Email`: `c27.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | Nombre aceptado (incluso si 2 fuera exclusivo); se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres.» + definición P5 | valor límite · 2 + 1 (3) | R5 |
| **C28** | `Nombre completo` con 49 caracteres (límite interior válido) | `Nombre completo`: cadena de 49 caracteres sin espacio inicial (ej. `A` seguido de 48 `b`) · `Email`: `c28.test@ejemplo.com` · `Contraseña`: `ClaveSegura2026` · `Edad`: `25` · pulsar `Crear cuenta` | Nombre aceptado (incluso si 50 fuera exclusivo); se crea la cuenta y se visualiza `"¡Registro exitoso! Tu cuenta ha sido creada."`. | CA2 · REQ-R02 · «El nombre debe tener entre 2 y 50 caracteres.» + definición P5 | valor límite · 50 − 1 (49) | R5 |

---

## 6. Cobertura por criterio de aceptación

| Criterio | Reglas (`RG`) cubiertas | Casos que lo cubren |
|---|---|---|
| **CA1 (`REQ-R01`)** — cuatro campos obligatorios | RG1, RG2, RG3, RG4, RG13 | C01, C13, C14, C15, C16, C25 |
| **CA2 (`REQ-R02`)** — longitud de nombre y sin espacio inicial | RG5, RG6, RG13, RG24 | C01, C19, C20, C21, C22, C23, C27, C28 |
| **CA3 (`REQ-R03`)** — formato válido de email | RG7, RG8, RG13 | C01, C17, C18, C26 |
| **CA4 (`REQ-R04`)** — contraseña entre 8 y 64 caracteres (inclusive) | RG9, RG10, RG13, RG16, RG17, RG18, RG19 | C01, C03, C04, C05, C06 |
| **CA5 (`REQ-R05`)** — edad entre 16 y 99 (inclusive), solo enteros | RG4, RG11, RG12, RG13, RG20, RG21, RG22, RG23, RG25 | C01, C07, C08, C09, C10, C11, C12, C16 |
| **CA6 (`REQ-R06`)** — limpieza completa tras registro exitoso | RG14 | C24 |
| **CA7 (`REQ-R07`)** — no registrar email existente | RG13, RG15 | C01, C02 |

---

## 7. Criterio de terminado — verificación (para firmar por la QA)

- [x] Cada criterio de aceptación (`CA1` a `CA7`) tiene al menos un caso.
- [x] Cada caso cita criterio, requerimiento y fragmento literal de `docs/HU-registro.md` (más las definiciones acordadas con la QA en la sesión).
- [x] Todo rango tiene sus valores límite (`CA2`: 1, 2, 50, 51; `CA4`: 7, 8, 64, 65; `CA5`: 15, 16, 99, 100).
- [x] Ningún resultado esperado inventa un texto que no esté en la fuente o confirmado por la QA.
- [x] Cada `POR CONFIRMAR` apunta a una pregunta abierta de la sección 3 (`P1`, `P4`).
- [x] La QA revisó cada caso contra la fuente y firmó el campo **Responsable** arriba. ✓ Firmado.

---

*Producido con la skill `derivar-casos-de-hu` · reglas de `.agents/rules/criterio-qa.md` · qa-automation-portfolio · 2026-12-06*

