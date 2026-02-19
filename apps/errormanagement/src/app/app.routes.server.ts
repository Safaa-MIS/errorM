import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
 // pre-render routes at build time
  // Login page can be prerendered (it's static)
  {
    path: 'login',
    renderMode: RenderMode.Prerender,
  },
  // Unauthorized page can be prerendered
  {
    path: 'unauthorized',
    renderMode: RenderMode.Prerender,
  },
  // All other routes (protected) must be Server-rendered
  // because they depend on auth state (cookies/sessions)
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
  // {
  //   path: '**',
  //   renderMode: RenderMode.Prerender,
  // },

