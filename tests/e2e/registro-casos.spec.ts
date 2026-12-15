import { test, expect } from '../fixtures';

// Casos C01 a C28 · Registro de estudiante (HU-REG-01, REQ-R01 a REQ-R07)
// Fuente: docs/casos-registro.md §5 (revisado en docs/revision-registro.md).

const emailUnico = (caso: string) =>
  `qa.${caso.toLowerCase()}.${Date.now()}.${Math.floor(Math.random() * 10_000)}@ejemplo.com`;

// Casos positivos de registro exitoso (C01, C04, C05, C08, C09, C20, C21, C27, C28)
const positivos = [
  {
    caso: 'C01', req: 'REQ-R01..R05, REQ-R07',
    titulo: 'registro exitoso con datos válidos muestra confirmación',
    nombre: 'Carlos Méndez', contrasena: 'ClaveSegura2026', edad: '25',
  },
  {
    caso: 'C04', req: 'REQ-R04',
    titulo: 'contraseña con 8 caracteres (mínimo inclusive) permite registro',
    nombre: 'Carlos Méndez', contrasena: '12345678', edad: '25',
  },
  {
    caso: 'C05', req: 'REQ-R04',
    titulo: 'contraseña con 64 caracteres (máximo inclusive) permite registro',
    nombre: 'Carlos Méndez', contrasena: 'a'.repeat(64), edad: '25',
  },
  {
    caso: 'C08', req: 'REQ-R05',
    titulo: 'edad igual a 16 (mínimo inclusive) permite registro',
    nombre: 'Carlos Méndez', contrasena: 'ClaveSegura2026', edad: '16',
  },
  {
    caso: 'C09', req: 'REQ-R05',
    titulo: 'edad igual a 99 (máximo inclusive) permite registro',
    nombre: 'Carlos Méndez', contrasena: 'ClaveSegura2026', edad: '99',
  },
  {
    // POR CONFIRMAR (P1): si 2 fuera exclusivo en lugar de inclusive, requiere decisión de QA.
    caso: 'C20', req: 'REQ-R02',
    titulo: 'nombre con 2 caracteres permite registro (borde inferior)',
    nombre: 'Ab', contrasena: 'ClaveSegura2026', edad: '25',
  },
  {
    // POR CONFIRMAR (P1): si 50 fuera exclusivo en lugar de inclusive, requiere decisión de QA.
    caso: 'C21', req: 'REQ-R02',
    titulo: 'nombre con 50 caracteres permite registro (borde superior)',
    nombre: `A${'b'.repeat(49)}`, contrasena: 'ClaveSegura2026', edad: '25',
  },
  {
    caso: 'C27', req: 'REQ-R02',
    titulo: 'nombre con 3 caracteres (límite interior válido) permite registro',
    nombre: 'Ana', contrasena: 'ClaveSegura2026', edad: '25',
  },
  {
    caso: 'C28', req: 'REQ-R02',
    titulo: 'nombre con 49 caracteres (límite interior válido) permite registro',
    nombre: `A${'b'.repeat(48)}`, contrasena: 'ClaveSegura2026', edad: '25',
  },
];

for (const fila of positivos) {
  test(`${fila.caso} · ${fila.req} · ${fila.titulo}`, async ({ registroCasosPage }) => {
    // ACTUAR
    await registroCasosPage.registrarse(fila.nombre, emailUnico(fila.caso), fila.contrasena, fila.edad);

    // VERIFICAR
    await expect(registroCasosPage.mensajeExito).toBeVisible();
  });
}

// Caso C24 · REQ-R06 · Limpieza completa del formulario tras registro exitoso.
// Fuente: docs/casos-registro.md §5, fila C24.
test('C24 · REQ-R06 · tras registro exitoso el formulario se limpia completamente', async ({ registroCasosPage }) => {
  test.fail(); // BUG-REG-01, visto el 6/12/2026 y 14/12/2026: el campo Nombre completo conserva el valor tras registrar.
  // ACTUAR
  await registroCasosPage.registrarse('Laura Torres', emailUnico('C24'), 'ClaveSegura2026', '22');

  // VERIFICAR
  await expect(registroCasosPage.mensajeExito).toBeVisible();
  await expect(registroCasosPage.nombre).toHaveValue('');
  await expect(registroCasosPage.email).toHaveValue('');
  await expect(registroCasosPage.contrasena).toHaveValue('');
  await expect(registroCasosPage.edad).toHaveValue('');
});

// Casos negativos con mensaje de error definido (C02, C03, C06, C07, C10, C13–C19, C22, C26)
const negativosConMensaje: Array<{
  caso: string;
  req: string;
  titulo: string;
  nombre: string;
  email: string;
  contrasena: string;
  edad: string;
  error: string;
  bugConocido?: string;
}> = [
  {
    caso: 'C02', req: 'REQ-R07',
    titulo: 'email ya existente en el sistema muestra error y no registra',
    nombre: 'Ana García', email: 'ana.garcia@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'Este email ya está registrado',
  },
  {
    caso: 'C03', req: 'REQ-R04',
    titulo: 'contraseña con 7 caracteres muestra error y no registra',
    nombre: 'Carlos Méndez', email: 'c03.test@ejemplo.com', contrasena: '1234567', edad: '25',
    error: 'La contraseña debe tener al menos 8 caracteres',
  },
  {
    caso: 'C06', req: 'REQ-R04',
    titulo: 'contraseña con 65 caracteres muestra error y no registra',
    nombre: 'Carlos Méndez', email: 'c06.test@ejemplo.com', contrasena: 'a'.repeat(65), edad: '25',
    error: 'La contraseña no puede tener más de 64 caracteres',
    bugConocido: 'BUG-REG-02, visto el 6/12/2026 y 14/12/2026: no muestra el mensaje de máximo 64 caracteres.',
  },
  {
    caso: 'C07', req: 'REQ-R05',
    titulo: 'edad igual a 15 muestra error y no registra',
    nombre: 'Carlos Méndez', email: 'c07.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '15',
    error: 'Debes tener al menos 16 años',
  },
  {
    caso: 'C10', req: 'REQ-R05',
    titulo: 'edad igual a 100 muestra error y no registra',
    nombre: 'Carlos Méndez', email: 'c10.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '100',
    error: 'La edad máxima es 99',
  },
  {
    caso: 'C13', req: 'REQ-R01',
    titulo: 'nombre vacío muestra error de campo obligatorio y no registra',
    nombre: '', email: 'c13.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El nombre es obligatorio',
  },
  {
    caso: 'C14', req: 'REQ-R01',
    titulo: 'email vacío muestra error de campo obligatorio y no registra',
    nombre: 'Carlos Méndez', email: '', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El email es obligatorio',
  },
  {
    caso: 'C15', req: 'REQ-R01',
    titulo: 'contraseña vacía muestra error de campo obligatorio y no registra',
    nombre: 'Carlos Méndez', email: 'c15.test@ejemplo.com', contrasena: '', edad: '25',
    error: 'La contraseña es obligatoria',
  },
  {
    caso: 'C16', req: 'REQ-R01, REQ-R05',
    titulo: 'edad vacía muestra error de campo obligatorio y no registra',
    nombre: 'Carlos Méndez', email: 'c16.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '',
    error: 'La edad es obligatoria',
  },
  {
    caso: 'C17', req: 'REQ-R03',
    titulo: 'email sin arroba muestra error de formato inválido y no registra',
    nombre: 'Carlos Méndez', email: 'carlosejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El email no tiene un formato válido',
  },
  {
    caso: 'C18', req: 'REQ-R03',
    titulo: 'email con arroba sin dominio con punto muestra error de formato y no registra',
    nombre: 'Carlos Méndez', email: 'carlos@ejemplo', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El email no tiene un formato válido',
    bugConocido: 'BUG-REG-03, visto el 6/12/2026 y 14/12/2026: no muestra el mensaje de formato inválido.',
  },
  {
    caso: 'C19', req: 'REQ-R02',
    titulo: 'nombre con 1 carácter muestra error de longitud y no registra',
    nombre: 'A', email: 'c19.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El nombre debe tener entre 2 y 50 caracteres',
  },
  {
    caso: 'C22', req: 'REQ-R02',
    titulo: 'nombre con 51 caracteres muestra error de longitud y no registra',
    nombre: `A${'b'.repeat(50)}`, email: 'c22.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El nombre debe tener entre 2 y 50 caracteres',
  },
  {
    caso: 'C26', req: 'REQ-R03',
    titulo: 'email sin caracteres antes de la arroba muestra error de formato y no registra',
    nombre: 'Carlos Méndez', email: '@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
    error: 'El email no tiene un formato válido',
  },
];

for (const fila of negativosConMensaje) {
  test(`${fila.caso} · ${fila.req} · ${fila.titulo}`, async ({ registroCasosPage }) => {
    if (fila.bugConocido) {
      test.fail();
    }
    // ACTUAR
    await registroCasosPage.registrarse(fila.nombre, fila.email, fila.contrasena, fila.edad);

    // VERIFICAR · lo que SÍ pasa, lo que NO pasa, y dónde sigo
    await expect(registroCasosPage.mensajeError(fila.error)).toBeVisible();
    await expect(registroCasosPage.mensajeExito).not.toBeVisible();
    await expect(registroCasosPage.botonCrearCuenta).toBeVisible();
  });
}

// Caso C25 · REQ-R01, REQ-R05 · Envío con los cuatro campos obligatorios vacíos simultáneamente.
// Fuente: docs/casos-registro.md §5, fila C25.
test('C25 · REQ-R01, REQ-R05 · envío con los cuatro campos vacíos muestra todos los errores obligatorios', async ({ registroCasosPage }) => {
  // ACTUAR
  await registroCasosPage.registrarse('', '', '', '');

  // VERIFICAR
  await expect(registroCasosPage.mensajeError('El nombre es obligatorio')).toBeVisible();
  await expect(registroCasosPage.mensajeError('El email es obligatorio')).toBeVisible();
  await expect(registroCasosPage.mensajeError('La contraseña es obligatoria')).toBeVisible();
  await expect(registroCasosPage.mensajeError('La edad es obligatoria')).toBeVisible();
  await expect(registroCasosPage.mensajeExito).not.toBeVisible();
  await expect(registroCasosPage.botonCrearCuenta).toBeVisible();
});

// Casos negativos con texto exacto de error POR CONFIRMAR (C11, C12, C23)
const negativosPorConfirmar = [
  {
    // POR CONFIRMAR (P4): mensaje exacto en pantalla pendiente de confirmar.
    caso: 'C11', req: 'REQ-R05',
    titulo: 'edad con valor decimal no permite registro exitoso',
    nombre: 'Carlos Méndez', email: 'c11.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25.5',
  },
  {
    // POR CONFIRMAR (P4): mensaje exacto en pantalla pendiente de confirmar.
    caso: 'C12', req: 'REQ-R05',
    titulo: 'edad con valor negativo no permite registro exitoso',
    nombre: 'Carlos Méndez', email: 'c12.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '-18',
  },
  {
    // POR CONFIRMAR (P1): mensaje exacto en pantalla pendiente de confirmar.
    caso: 'C23', req: 'REQ-R02',
    titulo: 'nombre iniciando con espacio no permite registro exitoso',
    nombre: ' Ana García', email: 'c23.test@ejemplo.com', contrasena: 'ClaveSegura2026', edad: '25',
  },
];

for (const fila of negativosPorConfirmar) {
  test(`${fila.caso} · ${fila.req} · ${fila.titulo}`, async ({ registroCasosPage }) => {
    // ACTUAR
    await registroCasosPage.registrarse(fila.nombre, fila.email, fila.contrasena, fila.edad);

    // VERIFICAR · no registra y permanece en el formulario (texto de error POR CONFIRMAR)
    await expect(registroCasosPage.mensajeExito).not.toBeVisible();
    await expect(registroCasosPage.botonCrearCuenta).toBeVisible();
  });
}

