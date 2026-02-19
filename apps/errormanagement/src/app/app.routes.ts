import { Route } from '@angular/router';
import { permissionGuard } from '@errormanagement/data-access-auth';
import { authGuard, noAuthGuard } from '@errormanagement/utils';
export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'applications',
  },
  {
    path: 'login',
    // canActivate: [noAuthGuard],
    loadComponent: () =>
      import('@errormanagement/feature-login').then((m) => m.FeatureLogin),
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('@errormanagement/shared/ui').then((m) => m.UnauthorizedComponent),
  },
  {
    path: 'applications',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        canActivate: [authGuard],
        loadComponent: () =>
          import('@errormanagement/feature-cards').then((m) => m.FeatureCards),
      },
      {
        path: 'patientservices',
        canActivateChild: [permissionGuard],
        loadComponent: () =>
          import('@errormanagement/shared/ui').then((m) => m.MainLayout),
        children: [
          {
            path: '',
            canActivate: [permissionGuard],
            data: { permission: 'view_patientservices' },
            loadComponent: () =>
              import('@errormanagement/patientservices').then(
                (m) => m.Patientservices,
              ),
          },
          {
            path: 'medicalservices',
            canActivateChild: [permissionGuard],
            children: [
              {
                path: 'sickleave',
                canActivate: [permissionGuard],
                data: { permission: 'view_medicalservices_sickleave' },
                loadComponent: () =>
                  import('@errormanagement/patientservices').then(
                    (m) => m.FeatureSickleave,
                  ),
              },
              {
                path: 'medicalreport',
                canActivate: [permissionGuard],
                data: { permission: 'view_medicalservices_medicalreport' },
                loadComponent: () =>
                  import('@errormanagement/patientservices').then(
                    (m) => m.FeatureMedicalreport,
                  ),
              },
              {
                path: 'vaccines',
                canActivate: [permissionGuard],
                data: { permission: 'view_medicalservices_vaccines' },
                loadComponent: () =>
                  import('@errormanagement/patientservices').then(
                    (m) => m.FeatureVaccines,
                  ),
              },
              {
                path: 'labresults',
                canActivate: [permissionGuard],
                data: { permission: 'view_medicalservices_labresults' },
                loadComponent: () =>
                  import('@errormanagement/patientservices').then(
                    (m) => m.FeatureLabresults,
                  ),
              },
            ],
          },
        ],
      },
      {
        path: 'clinicalattachment',
        canActivateChild: [permissionGuard],
        loadComponent: () =>
          import('@errormanagement/shared/ui').then((m) => m.MainLayout),
        children: [
          {
            path: '',
            canActivate: [permissionGuard],
            data: { permission: 'view_clinicalattachment' },
            loadComponent: () =>
              import('@errormanagement/clinicalattachment').then(
                (m) => m.Clinicalattachment,
              ),
          },
          {
            path: 'list',
            canActivate: [permissionGuard],
            data: { permission: 'view_clinicalattachment_applications' },
            loadComponent: () =>
              import('@errormanagement/clinicalattachment').then(
                (m) => m.ClinicalAttachmentList,
              ),
          },
          {
            path: 'checkpermission',
            canActivate: [permissionGuard],
            data: { permission: 'view_clinicalattachment_checkpermission' },
            loadComponent: () =>
              import('@errormanagement/clinicalattachment').then(
                (m) => m.Checkuserpermission,
              ),
          },
        ],
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'applications',
  },
];
