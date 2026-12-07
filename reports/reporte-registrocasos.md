# Reporte de registro de casos

## Resumen de ejecución

- **Total de casos ejecutados:** 28
- **Casos aprobados:** 25
- **Casos fallidos:** 3
- **Duración:** 1.4 minutos
- **Archivo fuente:** `evidence/validacion-registro-casos.txt`

## Resultado

| Caso | Estado | Detalle del error |
|---|---|---|
| C24 — REQ-R06 | ❌ Fallido | Tras el registro exitoso, el formulario no se limpió completamente. El campo **Nombre completo** conservó el valor `Laura Torres` en lugar de quedar vacío. |
| C06 — REQ-R04 | ❌ Fallido | No apareció el mensaje esperado: `La contraseña no puede tener más de 64 caracteres`. Se probó una contraseña de 65 caracteres. |
| C18 — REQ-R03 | ❌ Fallido | No apareció el mensaje esperado: `El email no tiene un formato válido`. Se probó un email con arroba pero sin dominio con punto. |

## Casos fallidos

### C24 — REQ-R06

**Descripción:** Tras registro exitoso el formulario se limpia completamente.

**Error observado:**

- Se mostró el mensaje de éxito.
- El campo **Nombre completo** esperaba quedar vacío.
- Recibió el valor `Laura Torres`.
- Falló la aserción `toHaveValue('')` con un timeout de 5000 ms.

### C06 — REQ-R04

**Descripción:** Contraseña con 65 caracteres muestra error y no registra.

**Error observado:**

- Se esperaba el mensaje visible `La contraseña no puede tener más de 64 caracteres`.
- El elemento no apareció durante el timeout de 5000 ms.
- Falló la aserción `toBeVisible()`.

### C18 — REQ-R03

**Descripción:** Email con arroba sin dominio con punto muestra error de formato y no registra.

**Error observado:**

- Se esperaba el mensaje visible `El email no tiene un formato válido`.
- El elemento no apareció durante el timeout de 5000 ms.
- Falló la aserción `toBeVisible()`.
