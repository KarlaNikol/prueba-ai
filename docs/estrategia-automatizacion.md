# Estrategia de automatización — Academia sin Humo

**Sistema bajo prueba:** `https://playground.calidadsinhumo.com`
**Especificación:** `https://playground.calidadsinhumo.com/documentacion`
**Fecha de esta versión:**
**Responsable:**

> Este archivo **no es un ejercicio de clase**. Es el backlog que dirige lo que se construye desde
> C10: cuando abras Playwright, el primer test sale de la sección 5 de este archivo.
>
> Tres reglas que lo sostienen:
>
> 1. **Ningún ítem entra sin fuente.** Si no puedes decir de qué archivo, REQ o fila salió, no es un
>    candidato: es una idea. Las ideas van a la sección 6.
> 2. **Las columnas «decisión» y «razón» las escribes tú.** El score ordena la conversación; no la
>    cierra. Desde C7, quien propone los números puede ser una skill. Quien firma, no.
> 3. **«No automatizar» no significa «no probar».** Cada descarte dice qué se hace en su lugar.

---

## 0. De dónde salieron los candidatos

| Fuente | Qué aporta | Dónde vive |
|---|---|---|
| `docs/contrato-api.md` §4 y §5 | las discrepancias con su REQ y las incógnitas que escribiste ejecutando | C6 |
| `docs/contrato-api.md` §10 | **tu lista cruda**: todo lo que se te ocurrió probar, sin ordenar | tarea de C6 |
| `docs/mapa-selectores.md` | los elementos del login ya localizados y comprobados en el DOM real | C3 · C4 |
| Lo que sé de mi equipo | cada cuánto sale una versión, qué está por cambiar, qué datos puedo preparar | mi cabeza — y por eso ninguna IA lo tiene |

---

## 1. Contexto que hoy tengo (lo que la IA no puede saber)

> Rellena lo que sepas. Lo que no sepas, escríbelo como pregunta: también es información, y es la
> entrada nº 2 de la skill que prioriza. Si esta sección está vacía, la mitad de los puntajes va a
> volver marcada `SIN CONTEXTO` — y eso es correcto, no es un fallo.

- **Cada cuánto sale una versión nueva:**
- **Qué parte del producto está por cambiar o en construcción:** Producto quiere publicar el registro en la próxima versión y las notas del equipo dicen que el diseño del formulario no se va a tocar (`docs/HU-registro.md`, Notas del equipo). No hay información sobre cambios previstos en API, login o cursos.
- **Qué datos de prueba puedo preparar o resetear sin pedirle permiso a nadie:** SIN CONTEXTO. La suite genera emails únicos para altas nuevas; no está documentado si se puede limpiar/resetear el entorno ni qué datos persistentes se pueden usar.
- **Qué falla dejaría a un usuario afuera del producto:** Si falla el registro, la persona no llega al login ni a los cursos (`docs/HU-registro.md`, Notas del equipo). También falta confirmar qué otros flujos bloquean el acceso.
- **Cuánto tiempo tengo por semana para mantener tests:**

> **Pendiente de la QA:** completar la frecuencia de releases, la disponibilidad/reset de datos y el tiempo semanal de mantenimiento. No asignar puntajes dependientes de esos datos hasta resolverlos.

---

## 2. Los cuatro criterios y la escala

Cada candidato se puntúa de **1 a 3** en cuatro criterios. **Los cuatro apuntan en la misma
dirección: más alto = mejor candidato a automatizar.**

| Criterio | La pregunta | 1 punto | 2 puntos | 3 puntos |
|---|---|---|---|---|
| **Frecuencia** | ¿cada cuánto habría que volver a correr esta prueba? | una sola vez | de vez en cuando, en alguna versión | en cada versión, o todos los días |
| **Estabilidad** | ¿cambia seguido lo que esta prueba verifica? | cambia cada semana o está en construcción | cambia a veces | estable desde hace meses |
| **Riesgo** | si esto falla en producción, ¿qué tan grave es? | cosmético: nadie se entera | molesta, pero se puede seguir trabajando | crítico: acceso, datos, dinero, seguridad |
| **Mantenimiento** | ¿cuánto trabajo cuesta mantener vivo este test? | caro: dato que se prepara a mano, espera fija, depende de terceros, selector frágil | mantenible con esfuerzo | barato: dato controlado, selector estable, respuesta textual |

> **Ojo con el cuarto.** Es el que se lee al revés: **3 es el más FÁCIL de mantener.** Está invertido
> a propósito para que los cuatro sumen en la misma dirección y el total se lea derecho.

**Total** = suma de los cuatro. Va de **4** a **12**.

| Total | Zona | Lectura |
|---|---|---|
| 10 – 12 | 🟢 verde | candidato claro |
| 7 – 9 | 🟡 amarillo | hay una tensión entre criterios: decides tú y lo argumentas |
| 4 – 6 | 🔴 rojo | no automatizar por ahora |

> **La zona es una lectura, no una sentencia.** Un total de 10 con **estabilidad = 1** puede ser un
> no: significa que el test se va a romper todas las semanas antes de haber encontrado un bug. Un
> criterio en 1 puede tumbar un puntaje alto, y eso se escribe en la columna «razón».
>
> Y al revés también: **tres candidatos pueden sacar 12 y terminar con tres decisiones distintas.**
> En el ejercicio de C7, las filas `L1`, `E2` y `CAT1` obtuvieron ese total. El total no las separó;
> las separaron tres preguntas que los cuatro criterios no hacen:
>
> - **¿para qué está este test?** — si no puedes declarar su propósito, no entra;
> - **¿cuándo se escribe?** — un test contra un bug conocido y sin arreglar nace en rojo;
> - **¿qué bug atraparía que no atrape otro?** — si la respuesta es «ninguno», es redundante.

**Decisiones posibles** (no son solo dos):

`AUTOMATIZAR YA` · `AUTOMATIZAR DESPUÉS DE …` · `PROBAR A MANO` · `EXPLORATORIO` · `NO PROBAR`

| Decisión | Cuándo | Qué significa |
|---|---|---|
| `AUTOMATIZAR YA` | verde y sin condición pendiente | entra a la primera tanda |
| `AUTOMATIZAR DESPUÉS DE …` | el candidato vale, pero falta algo concreto | se escribe **qué** falta: un arreglo, un dato de prueba, que el rediseño termine |
| `PROBAR A MANO` | no vale el mantenimiento, pero sí la verificación | queda en el checklist de la versión |
| `EXPLORATORIO` | no hay expectativa definida todavía | se reserva tiempo para mirarlo sin guion |
| `NO PROBAR` | ni el riesgo ni la frecuencia lo justifican | se escribe igual, con su razón, para no volver a discutirlo el mes que viene |

---

## 3. El backlog priorizado

> Filas iniciales basadas en fuentes del repositorio y en la suite existente. Son **propuestas no
> firmadas**: la QA debe confirmar la decisión y la razón. `SIN CONTEXTO` no equivale a cero ni
> permite asignar total o zona.

| # | Candidato | Fuente | Frec | Estab | Riesgo | Mant | Total | Zona | Decisión (mía) | Razón (mía) | Qué cambiaría mi decisión |
|---|---|---|---:|---:|---:|---:|---:|---|---|---|---|
| REG-UI-01 | Registro UI válido muestra confirmación (`C01`) | `docs/HU-registro.md` CA1–CA5, CA7; `docs/casos-registro.md` C01; `tests/e2e/registro-casos.spec.ts` | SIN CONTEXTO | SIN CONTEXTO | 3 | SIN CONTEXTO | SIN CONTEXTO | SIN CONTEXTO | PENDIENTE: QA | PENDIENTE: QA | Cadencia de releases, datos de prueba/reset y tiempo de mantenimiento. |
| REG-API-01 | `POST /api/register` con datos válidos devuelve `201` y la estructura de éxito (`API-01`) | `docs/contrato-api.md` §4; `docs/casos-api-registro.md` API-01; `tests/api/register.api.spec.ts` | SIN CONTEXTO | SIN CONTEXTO | 3 | SIN CONTEXTO | SIN CONTEXTO | SIN CONTEXTO | PENDIENTE: QA | PENDIENTE: QA | Cadencia de releases, confirmación del contrato de entrada y datos de prueba/reset. |
| REG-UI-02 | Cuatro campos vacíos muestran sus cuatro errores (`C25`) | `docs/HU-registro.md` CA1, REQ-R01; `docs/casos-registro.md` C25; `tests/e2e/registro-casos.spec.ts` | SIN CONTEXTO | SIN CONTEXTO | 2 | SIN CONTEXTO | SIN CONTEXTO | SIN CONTEXTO | PENDIENTE: QA | PENDIENTE: QA | Cadencia de releases y tiempo de mantenimiento; confirmar que los textos de la captura aprobada siguen vigentes. |
| REG-UI-03 | Tras registro exitoso se limpian los cuatro campos (`C24`) | `docs/HU-registro.md` CA6, REQ-R06; `docs/casos-registro.md` C24; `tests/e2e/registro-casos.spec.ts` | SIN CONTEXTO | SIN CONTEXTO | 2 | SIN CONTEXTO | SIN CONTEXTO | SIN CONTEXTO | PENDIENTE: QA | PENDIENTE: QA | Resolver y volver a verificar `BUG-REG-01`; el test actual está marcado como fallo esperado. |
| COURSE-API-01 | Inscribirse reduce en 1 los cupos disponibles (`REQ-C04`) | `docs/contrato-api.md` §1, REQ-C04; `tests/api/courses.api.spec.ts` | SIN CONTEXTO | SIN CONTEXTO | 2 | SIN CONTEXTO | SIN CONTEXTO | SIN CONTEXTO | PENDIENTE: QA | PENDIENTE: QA | Resolver y volver a verificar `BUG-COURSES-01`; el test actual está marcado como fallo esperado. |

> **Por confirmar antes de firmar:** las filas anteriores describen candidatos que ya tienen tests
> asociados; no afirman que la suite se haya ejecutado en esta revisión ni que esté verde. La QA
> completa los puntajes que dependan del contexto, decide el orden y escribe sus razones.

### Firma de esta versión del backlog

> **Esto no es una formalidad.** Firmar quiere decir que si dentro de un mes alguien pregunta por qué
> un ítem quedó afuera, la razón está escrita y tiene tu nombre al lado. Una tabla generada por una
> skill y sin firmar no es un backlog: es una propuesta.

- **Firmo yo:** *(pendiente de la QA; no firmado)*
- **Fecha:**
- **Filas firmadas:** 0 de 5
- **Quién propuso los puntajes:** no se ejecutó una corrida de priorización; completar después de puntuar con contexto suficiente.
- **Lo que NO firmo todavía, y qué dato me falta:** todas las filas; faltan decisiones y razones de la QA, además de contexto para frecuencia, estabilidad y mantenimiento.

---

## 4. Los descartes, con su razón

> Un descarte sin razón escrita se vuelve a discutir el mes que viene. Uno con razón escrita se
> defiende en treinta segundos.

| Candidato descartado | Por qué no se automatiza | Qué se hace en su lugar |
|---|---|---|
| El botón *Iniciar sesión* conserva el color de marca | cosmético y sin requerimiento que lo respalde | revisión visual en cada versión |
| Edad decimal (`C11`) | Ni `HU-registro.md` CA5 ni REQ-R05 dicen que la edad deba ser entera. No se asigna un resultado esperado. | Preguntar a Producto si se permite o se rechaza; si se confirma una regla, actualizar la fuente y derivar el caso. |
| Edad negativa (`C12`) | REQ-R05 define el rango 16–99, pero no define el tratamiento del campo ni el mensaje ante `-18`; el test actual no demuestra que la regla de rango sea la causa del rechazo. | Preguntar a Producto cómo se valida y qué evidencia visual se espera; registrar la respuesta antes de mantener el caso como verificación de esa regla. |
| Nombre con espacio inicial (`C23`) | REQ-R02 define longitud, pero no espacios iniciales. La regla y su error no tienen fuente confirmada. | Preguntar a Producto si se recorta, se acepta o se rechaza y cuál es el resultado esperado. |

---

## 5. Los tres primeros

> Esta es la sección que se abrió en **C10** para ordenar la primera implementación. En esta versión,
> los tres candidatos propuestos ya tienen tests asociados: el orden queda sujeto a la QA y no
> representa tareas nuevas de implementación.

| Orden | Candidato | Por qué va primero | Qué evidencia voy a producir |
|---|---|---|---|
| 1 · propuesta | `REG-UI-01` · C01, registro UI válido | La HU describe el registro como puerta de entrada; el caso ya tiene fuente y test asociado. El orden final lo confirma la QA. | Resultado del test y comprobación del mensaje de éxito. Esto no demuestra por sí solo persistencia en base de datos. |
| 2 · propuesta | `REG-API-01` · API-01, registro API válido | Comprueba por HTTP el camino feliz documentado para el endpoint de registro; el test ya existe. | Status `201`, `message` y campos `user.name`, `user.email` y `user.age`, según las aserciones actuales. |
| 3 · propuesta | `REG-UI-02` · C25, cuatro campos vacíos | Comprueba los cuatro mensajes obligatorios definidos en la HU/captura; el test ya existe. | Visibilidad de los cuatro mensajes, ausencia del mensaje de éxito y botón visible. |

> **Orden y selección pendientes de la QA.** Son propuestas basadas en fuentes disponibles, no
> decisiones firmadas ni confirmación de una ejecución reciente.

**Lo que hoy no se puede verificar** (y por qué):

- C11, C12 y C23: los tests actuales solo comprueban que no aparezca el mensaje de éxito y que el
  botón siga visible. Eso también pasa si el navegador bloquea la entrada, si aparece un error
  distinto o si la página no completa la acción. No demuestran cuál validación ocurrió ni que el
  servidor no haya creado la cuenta. Hace falta observar el comportamiento y obtener una regla de
  Producto antes de fijar el resultado esperado.
- Validaciones negativas de la API de registro: `docs/casos-api-registro.md` mantiene pendientes
  preguntas sobre status/cuerpo de error y contrato de entrada. La suite actual de registro API
  comprueba casos de éxito y duplicado; no cubre esas respuestas negativas.
- C24 y el test de inscripción de cursos están anotados como fallos conocidos (`BUG-REG-01`,
  `BUG-COURSES-01`). C06 y C18 también tienen fallos conocidos en los casos UI. La existencia de
  tests marcados `test.fail()` no demuestra que el producto ya cumpla; se requiere corregir y
  verificar cada comportamiento.
- La suite no demuestra funcionalidades fuera de sus aserciones, compatibilidad con todos los
  navegadores, accesibilidad ni persistencia real de cada registro. Esas afirmaciones requieren
  evidencia específica y no se infieren de un mensaje visible o de un status HTTP.

---

## 6. Ideas sin fuente

> Lo que se te ocurrió pero todavía no puedes rastrear a un archivo, un REQ o una observación
> propia. No entra al backlog hasta que tenga fuente. **Esta sección no es un fracaso: es la
> antesala.** Muchas veces una idea sin fuente es en realidad una pregunta que nadie hizo todavía.

- Edad decimal: ¿se rechaza, se redondea o se admite? ¿Qué evidencia espera Producto en pantalla?
- Edad negativa: ¿cómo debe responder el formulario cuando la entrada queda fuera del rango?
- Espacios al inicio del nombre: ¿se recortan, se aceptan o se rechazan?
- Estas son preguntas, no reglas ni resultados esperados. Hasta tener fuente aprobada, no convertirlas en casos automatizables.

---

## 7. Cómo se prioriza: la skill

> **La instrucción de priorización no está en este archivo.** Vive en un solo lugar:
> `.agents/skills/priorizar-automatizacion/SKILL.md`, la primera skill de este repositorio.
>
> La razón es práctica, no estética: cuando un procedimiento tiene dos copias, se corrige una y la
> otra sigue circulando vieja. Este archivo guarda **los criterios, la escala y las decisiones** —el
> formato del documento—. La skill guarda **el procedimiento** —qué se le pide, con qué límites y
> dónde para—.

### Mi zona en este proyecto

La zona se obtiene del total de los cuatro criterios de §2: **verde 10–12**, **amarillo 7–9** y
**rojo 4–6**. No es una calificación de la QA ni una decisión automática. Para el backlog actual,
las filas no tienen zona todavía: faltan datos para frecuencia, estabilidad y mantenimiento, así
que no corresponde completar total ni color. Aunque una fila resulte verde, la decisión y la razón
siguen siendo de la QA; un bug conocido, una pregunta de Producto o un test redundante pueden
cambiar el orden o dejarlo condicionado.

En esta propuesta, el registro aparece como área de alto impacto por ser la puerta de entrada, pero
eso no firma su prioridad. La QA confirma el orden y distingue la cobertura UI de la cobertura API.
Los casos C11, C12 y C23 quedan pendientes de aclaración de Producto antes de contarlos como
verificación de una regla concreta. Los casos asociados a bugs conocidos se mantienen identificados
como pendientes de corrección, no como evidencia de conformidad.

### Cómo se usa la skill

Lo que hay que saber para trabajar con ella:

| | |
|---|---|
| **Qué necesita** | 1 · la lista de candidatos con fuente (`contrato-api.md` §10 o la sección 6 de acá) · 2 · el contexto de equipo de la sección 1 · 3 · los criterios de la sección 2 |
| **Qué devuelve** | una tabla con `# · candidato · fuente · Frec · Estab · Riesgo · Mant · Total · Zona · qué dato me falta` |
| **Qué NO devuelve** | las columnas «decisión» y «razón». Esas dos no aparecen en su salida, por diseño |
| **Cuándo para y pregunta** | cuando un puntaje depende de un dato que no está en el repositorio |

**El único pedido que hace falta escribir**, si tu herramienta lee el repositorio:

```text
Usa la skill priorizar-automatizacion sobre los candidatos de docs/contrato-api.md §10
y el contexto de docs/estrategia-automatizacion.md §1.
```

Si tu herramienta **no** ve tus archivos, la sección 8 del `SKILL.md` explica qué pegar a mano. No
cambian los pasos, ni los límites, ni el criterio de terminado: cambia dónde vive el contexto.

---

## 8. Gate humano

- [ ] Cada ítem del backlog tiene su fuente: archivo, REQ o fila. Ninguno dice "se me ocurrió".
- [ ] Cada ítem tiene decisión **y** razón escritas por mí, no por la skill.
- [ ] Cada celda que la skill marcó `SIN CONTEXTO` está resuelta, o dice qué dato falta y a quién se lo voy a pedir.
- [ ] Hay al menos un descarte con su razón y con qué se hace en su lugar.
- [ ] La columna «qué cambiaría mi decisión» está llena en los tres primeros.
- [ ] Puedo defender el orden de la sección 5 delante de alguien que proponga otro.
- [ ] La firma de la sección 3 está completa, con fecha y con el número de filas firmadas.
- [ ] No hay ni una línea de código de test en este archivo. Eso empieza en C10.

**La prueba de la reunión:** si alguien señala una fila y pregunta *"¿por qué esto va antes que
aquello?"*, la respuesta tiene que ser una razón escrita, no *"lo puso la IA"* ni *"sumó más"*.

---

## 9. Adónde va este archivo

- **C8** convierte este repositorio en un sistema de trabajo completo: las reglas de
  `.agents/rules/criterio-qa.md` cosechadas de verdad, `agents.md` entendido, la portabilidad a otras
  herramientas y una segunda skill empaquetada sin guía paso a paso.
- **C9** tomó la fila `L1` de una versión anterior de la sección 3 y le generó casos de prueba con
  un juez que los revisó.
- **C10** abrió la sección 5 para elegir el primer test de Playwright; los candidatos de esta versión
  ya tienen tests asociados, así que el orden propuesto debe confirmarse antes de asignar trabajo.
- **C11 a C17** vuelven acá cada vez que hay que decidir qué se prueba a continuación.
- **C18 a C20** lo usan como estrategia del proyecto final: un backlog con razones escritas es la
  parte del portfolio que se puede defender en una entrevista.

Este archivo es **vivo**: se revisa cuando el producto cambia, cuando cambia el equipo o cuando una
decisión envejece. Una estrategia de hace seis meses que nadie tocó no es una estrategia: es un
documento.
