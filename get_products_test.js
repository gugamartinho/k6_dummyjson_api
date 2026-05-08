import http from 'k6/http';
import { check, sleep, group } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 },   // Ramp-up: 0 to 10 users over 10s
    { duration: '30s', target: 50 },   // Ramp-up: 10 to 50 users over 30s
    { duration: '30s', target: 50 },   // Stay at 50 users for 30s
    { duration: '10s', target: 0 },    // Ramp-down: 50 to 0 users over 10s
  ],
  thresholds: {
    http_req_duration: ['p(95)<500', 'p(99)<1000'], // 95% of requests < 500ms, 99% < 1000ms
    http_req_failed: ['rate<0.1'],                  // Error rate < 10%
  },
};

export default function () {
  group('Get Products', function () {
    const response = http.get('https://dummyjson.com/products');
    
    check(response, {
      'status is 200': (r) => r.status === 200,
      'response time < 1000ms': (r) => r.timings.duration < 1000,
      'has products': (r) => r.body.includes('products')
    });

    sleep(1);
  });
}
