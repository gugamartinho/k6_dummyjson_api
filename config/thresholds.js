// Thresholds de performance para diferentes tipos de teste

export const PERFORMANCE_THRESHOLDS = {
    smoke: {
        http_req_duration: ['p(99)<500'], // 99% das reqs abaixo de 500ms
        http_req_failed: ['rate<0.01'],   // Menos de 1% de erro
    },
    load: {
        http_req_duration: ['p(95)<1000'], // 95% abaixo de 1s
        http_req_failed: ['rate<0.05'],    // Menos de 5% de erro
    },
    stress: {
        http_req_duration: ['p(95)<2000'],
        http_req_failed: ['rate<0.10'],
    }
};