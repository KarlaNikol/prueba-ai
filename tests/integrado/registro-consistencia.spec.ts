import { test, expect } from '../fixtures';
import { RegisterService } from '../../services/register.service';

/**
 * Flujo integrado UI + API — Registro de estudiante (HU-REG-01)
 *
 * Selecciona los flujos críticos de riesgo ALTO (R1, R2) que conectan
 * POST https://academia-sin-humo.vercel.app/api/register con la UI de /registro y /login
 * en el mismo origen y compartiendo el contexto de sesión (`page.request`).
 *
 * Fuentes:
 *   - docs/contrato-api.md §4 (status 201 y 422)
 *   - docs/casos-registro.md §5 (C01, C02) y docs/casos-api-registro.md §5 (API-01, API-02)
 *   - docs/HU-registro.md (Historia: «para poder iniciar sesión e inscribirme en los cursos» · REQ-R07)
 */

test.use({ baseURL: 'https://academia-sin-humo.vercel.app' });

const emailUnico = (tag: string) =>
  `qa.int.${tag}.${Date.now()}.${Math.floor(Math.random() * 10_000)}@ejemplo.com`;

test('INT-01 · API-01 + C02 · REQ-R07 · usuario registrado por API es rechazado como duplicado en UI', async ({ page, registroCasosPage }) => {
  const registroApi = new RegisterService(page.request);
  const email = emailUnico('int01');

  await test.step('1. Capa API crea la cuenta (201)', async () => {
    const respuesta = await registroApi.registrar({
      name: 'Carlos Méndez',
      email,
      password: 'ClaveSegura2026',
      age: 25,
    });
    expect(respuesta.status(), 'la creación previa por API no devolvió 201').toBe(201);
  });

  await test.step('2. Capa UI intenta registrar el mismo email y debe rechazarlo', async () => {
    await registroCasosPage.registrarse('Carlos Méndez', email, 'ClaveSegura2026', '25');

    await expect(registroCasosPage.mensajeError('Este email ya está registrado')).toBeVisible();
    await expect(registroCasosPage.mensajeExito).not.toBeVisible();
    await expect(registroCasosPage.botonCrearCuenta).toBeVisible();
  });
});

test('INT-02 · C01 + API-02 · REQ-R01..R05, REQ-R07 · usuario registrado por UI devuelve 422 al repetirse en API', async ({ page, registroCasosPage }) => {
  const registroApi = new RegisterService(page.request);
  const email = emailUnico('int02');

  await test.step('1. Capa UI realiza el registro válido', async () => {
    await registroCasosPage.registrarse('Laura Torres', email, 'ClaveSegura2026', '22');
    await expect(registroCasosPage.mensajeExito).toBeVisible();
  });

  await test.step('2. Capa API recibe el mismo email y debe rechazar con 422', async () => {
    const duplicado = await registroApi.registrar({
      name: 'Laura Torres',
      email,
      password: 'ClaveSegura2026',
      age: 22,
    });
    expect(duplicado.status(), 'la API no rechazó con 422 el email recién registrado por UI').toBe(422);
  });
});

test('INT-03 · API-01 + L1 · HU-REG-01, REQ-L04 · usuario registrado por API puede iniciar sesión en /login', async ({ page, loginPage }) => {
  const registroApi = new RegisterService(page.request);
  const email = emailUnico('int03');

  await test.step('1. Capa API crea la estudiante nueva (201)', async () => {
    const respuesta = await registroApi.registrar({
      name: 'Lucía Gómez',
      email,
      password: 'ClaveSegura2026',
      age: 24,
    });
    expect(respuesta.status(), 'el registro por API no devolvió 201').toBe(201);
  });

  await test.step('2. Capa UI inicia sesión en /login con la cuenta recién creada', async () => {
    await loginPage.login(email, 'ClaveSegura2026');

    await expect(loginPage.saludo).toBeVisible();
    await expect(loginPage.saludo).toContainText('Lucía');
  });
});
