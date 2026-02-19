export const environment = {
  production: true,
  apiUrl: 'http://localhost:5200/api',
};

// // environment.prod.ts
// export const environment = {
//   production: true,
//   apiUrl: '/api',  // Use relative URL for same-origin requests
// };

// // For cross-origin, inject via environment variables at runtime
// export const environment = {
//   production: true,
//   apiUrl: typeof window !== 'undefined'
//     ? (window as any).__CONFIG__?.apiUrl || '/api'
//     : '/api'
// };
