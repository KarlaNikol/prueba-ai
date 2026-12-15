// Service object para POST /api/register (docs/contrato-api.md §0 y §4).
// Habla con la API y devuelve la respuesta. Ningún expect.

import { type APIRequestContext } from '@playwright/test';

export interface RegistroPayload {
  name: string;
  email: string;
  password: string;
  age: number;
}

export class RegisterService {
  readonly request: APIRequestContext;
  readonly endpoint = 'https://academia-sin-humo.vercel.app/api/register';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async registrar(datos: RegistroPayload) {
    return this.request.post(this.endpoint, { data: datos });
  }
}

