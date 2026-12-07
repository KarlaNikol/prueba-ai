// Page object extendido para los casos E2E de registro · docs/casos-registro.md.
// Mantiene intacto pages/registro.page.ts (C14).
// Las aserciones no viven acá: viven en tests/e2e/registro-casos.spec.ts.
// La preparación (crear el POM y llamar a goto) la hace la fixture registroCasosPage de tests/fixtures.ts.

import { type Locator, type Page } from '@playwright/test';

export class RegistroCasosPage {
  readonly page: Page;
  readonly nombre: Locator;
  readonly email: Locator;
  readonly contrasena: Locator;
  readonly edad: Locator;
  readonly botonCrearCuenta: Locator;
  readonly mensajeExito: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nombre = page.getByLabel('Nombre completo');
    this.email = page.getByLabel('Email');
    this.contrasena = page.getByLabel('Contraseña');
    this.edad = page.getByLabel('Edad');
    this.botonCrearCuenta = page.getByRole('button', { name: 'Crear cuenta' });
    this.mensajeExito = page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.', { exact: true });
  }

  mensajeError(texto: string): Locator {
    return this.page.getByText(texto, { exact: true });
  }

  async goto() {
    await this.page.goto('/registro');
  }

  async registrarse(nombre: string, email: string, contrasena: string, edad?: string) {
    await this.nombre.fill(nombre);
    await this.email.fill(email);
    await this.contrasena.fill(contrasena);
    if (edad !== undefined) {
      await this.edad.fill(edad);
    }
    await this.botonCrearCuenta.click();
  }
}

