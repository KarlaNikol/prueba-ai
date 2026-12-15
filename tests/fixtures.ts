import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { RegistroPage } from '../pages/registro.page';
import { RegistroCasosPage } from '../pages/registrocasos.page';
import { RegisterService } from '../services/register.service';
import { CursosService } from '../services/cursos.service';
import { EstudiantesPage } from '../pages/estudiantes.page';
import { EstudiantesService } from '../services/estudiantes.service';

export const test = base.extend<{ loginPage: LoginPage; registroPage: RegistroPage; registroCasosPage: RegistroCasosPage; registroApi: RegisterService; cursos: CursosService; estudiantesPage: EstudiantesPage; estudiantes: EstudiantesService }>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    },
    registroPage: async ({ page }, use) => {
        const registroPage = new RegistroPage(page);
        await registroPage.goto();
        await use(registroPage);
    },
    registroCasosPage: async ({ page }, use) => {
        const registroCasosPage = new RegistroCasosPage(page);
        await registroCasosPage.goto();
        await use(registroCasosPage);
    },
    registroApi: async ({ request }, use) => {
        await use(new RegisterService(request));
    },
    cursos: async ({ request }, use) => {
        await use(new CursosService(request));
    },
    estudiantesPage: async ({ page }, use) => {
        await use(new EstudiantesPage(page));
    },
    estudiantes: async ({ request }, use) => {
        await use(new EstudiantesService(request));
    },
});

export { expect } from '@playwright/test';