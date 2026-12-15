import { test, expect } from '../fixtures';

// POST https://academia-sin-humo.vercel.app/api/register
// Fuente: docs/contrato-api.md §0 y §4 · docs/casos-api-registro.md §5 · docs/HU-registro.md (REQ-R01..R07).

const emailUnico = (caso: string) =>
  `qa.${caso.toLowerCase()}.${Date.now()}.${Math.floor(Math.random() * 10_000)}@ejemplo.com`;

const casosExitosos = [
  {
    caso: 'API-01',
    req: 'REQ-R01..R05, REQ-R07',
    titulo: 'registro exitoso con datos válidos devuelve 201 y datos del usuario',
    name: 'Carlos Méndez',
    password: 'ClaveSegura2026',
    age: 25,
  },
  {
    caso: 'API-04',
    req: 'REQ-R04',
    titulo: 'contraseña con 8 caracteres (mínimo inclusive) devuelve 201',
    name: 'Carlos Méndez',
    password: '12345678',
    age: 25,
  },
  {
    caso: 'API-05',
    req: 'REQ-R04',
    titulo: 'contraseña con 64 caracteres (máximo inclusive) devuelve 201',
    name: 'Carlos Méndez',
    password: 'a'.repeat(64),
    age: 25,
  },
  {
    caso: 'API-08',
    req: 'REQ-R05',
    titulo: 'edad igual a 16 (mínimo inclusive) devuelve 201',
    name: 'Carlos Méndez',
    password: 'ClaveSegura2026',
    age: 16,
  },
  {
    caso: 'API-09',
    req: 'REQ-R05',
    titulo: 'edad igual a 99 (máximo inclusive) devuelve 201',
    name: 'Carlos Méndez',
    password: 'ClaveSegura2026',
    age: 99,
  },
  {
    caso: 'API-27',
    req: 'REQ-R02',
    titulo: 'nombre con 3 caracteres (límite interior válido) devuelve 201',
    name: 'Ana',
    password: 'ClaveSegura2026',
    age: 25,
  },
  {
    caso: 'API-28',
    req: 'REQ-R02',
    titulo: 'nombre con 49 caracteres (límite interior válido) devuelve 201',
    name: `A${'b'.repeat(48)}`,
    password: 'ClaveSegura2026',
    age: 25,
  },
];

for (const fila of casosExitosos) {
  test(`${fila.caso} · ${fila.req} · ${fila.titulo}`, async ({ registroApi }) => {
    const email = emailUnico(fila.caso);

    // ACTUAR
    const respuesta = await registroApi.registrar({
      name: fila.name,
      email,
      password: fila.password,
      age: fila.age,
    });

    // VERIFICAR
    // §4: «Status esperado | 201 registro exitoso»
    expect(respuesta.status(), `${fila.caso} no respondió el 201 esperado por §4`).toBe(201);

    // §4: «Qué devuelve | {"message": "Registro exitoso","user": {"name":"", "email": "", "age": ""}}»
    const cuerpo = await respuesta.json();
    expect(cuerpo.message, 'el campo "message" no coincide con §4').toBe('Registro exitoso');
    expect(cuerpo.user, 'el campo "user" no coincide con los campos prometidos en §4').toMatchObject({
      name: fila.name,
      email,
    });
    expect(cuerpo.user, 'al objeto "user" le falta el campo "age" prometido en §4').toHaveProperty('age');
  });
}

test('API-02 · REQ-R07 · registrar un email ya existente devuelve 422', async ({ registroApi }) => {
  const email = emailUnico('API-02');

  // PREPARAR · registrar primero el correo para asegurar estado repetible
  const creacion = await registroApi.registrar({
    name: 'Ana García',
    email,
    password: 'ClaveSegura2026',
    age: 25,
  });
  expect(creacion.status(), 'la creación previa para preparar el correo duplicado no devolvió 201').toBe(201);

  // ACTUAR · intentar registrar nuevamente el mismo correo
  const duplicado = await registroApi.registrar({
    name: 'Ana García',
    email,
    password: 'ClaveSegura2026',
    age: 25,
  });

  // VERIFICAR
  // §4: «Status esperado | 422 cuando el correo ya está registrado»
  expect(duplicado.status(), 'el registro con correo duplicado no respondió el 422 esperado por §4').toBe(422);
});

