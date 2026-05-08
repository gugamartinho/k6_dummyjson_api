// Perfis de carga para diferentes tipos de testes

export const LOAD_PROFILE = {
  smoke: [
    { duration: '10s', target: 5 },
  ],
  load: [
    { duration: '10s', target: 10 },
    { duration: '30s', target: 50 },
    { duration: '10s', target: 0 },
  ],
  stress: [
    { duration: '10s', target: 50 },
    { duration: '30s', target: 100 },
    { duration: '10s', target: 0 },
  ],
  spike: [
    { duration: '5s', target: 10 },
    { duration: '10s', target: 100 },
    { duration: '5s', target: 10 },
  ],
};
