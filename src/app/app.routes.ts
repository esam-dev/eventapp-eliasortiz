import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'eventos',
    pathMatch: 'full',
  },
  {
    path: 'eventos',
    loadComponent: () =>
      import('./pages/eventos/eventos.page').then((m) => m.EventosPage),
  },
  {
    path: 'eventos/:id',
    loadComponent: () =>
      import('./pages/evento-detalle/evento-detalle.page').then((m) => m.EventoDetallePage),
  },
  {
    path: 'eventos/:id/inscripcion',
    loadComponent: () =>
      import('./pages/inscripcion/inscripcion.page').then((m) => m.InscripcionPage),
  },
  {
    path: 'mis-inscripciones',
    loadComponent: () =>
      import('./pages/mis-inscripciones/mis-inscripciones.page').then((m) => m.MisInscripcionesPage),
  },
  {
    path: '**',
    redirectTo: 'eventos',
  },
];
