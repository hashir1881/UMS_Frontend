import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/auth/register/register').then((m) => m.Register),
  },
  {
    path: 'admission-test',
    loadComponent: () =>
      import('./pages/auth/admission-test/admission-test').then((m) => m.AdmissionTest),
  },
  {
    path: 'congratulations',
    loadComponent: () =>
      import('./pages/auth/congratulations/congratulations').then((m) => m.Congratulations),
  },
  {
    path: 'admin',
    loadComponent: () => import('./layout/admin-shell/admin-shell').then((m) => m.AdminShell),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/admin/dashboard/admin-dashboard').then((m) => m.AdminDashboard),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./pages/admin/students/admin-students').then((m) => m.AdminStudents),
      },
      {
        path: 'courses',
        loadComponent: () =>
          import('./pages/admin/courses/admin-courses').then((m) => m.AdminCourses),
      },
      {
        path: 'departments',
        loadComponent: () =>
          import('./pages/admin/departments/admin-departments').then((m) => m.AdminDepartments),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  {
    path: 'student',
    loadComponent: () => import('./layout/student-shell/student-shell').then((m) => m.StudentShell),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/student/dashboard/student-dashboard').then((m) => m.StudentDashboard),
      },
      {
        path: 'courses',
        loadComponent: () =>
          import('./pages/student/courses/student-courses').then((m) => m.StudentCourses),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/auth/page-not-found/page-not-found').then((m) => m.PageNotFound),
  },
];
