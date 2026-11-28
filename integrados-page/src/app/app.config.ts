import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

// Página única sin rutas: no se registra el router. Si un día hay más páginas,
// se agrega provideRouter aquí y sus rutas en app.routes.server.ts.
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay())],
};
