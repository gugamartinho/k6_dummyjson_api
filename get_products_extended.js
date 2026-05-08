import http from 'k6/http';
import { check, sleep, group } from 'k6';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<1000', 'p(99)<2000'],
    http_req_failed: ['rate<0.05'],
  },
};

export default function () {
  // Test 1: Get all products
  group('GET /products', function () {
    const response = http.get('https://dummyjson.com/products');
    
    check(response, {
      'status is 200': (r) => r.status === 200,
      'response time < 1000ms': (r) => r.timings.duration < 1000,
      'has products array': (r) => r.json('products') !== null,
      'products count > 0': (r) => r.json('products').length > 0,
    });

    sleep(1);
  });

  // Test 2: Get specific product
  group('GET /products/:id', function () {
    const response = http.get('https://dummyjson.com/products/1');
    
    check(response, {
      'status is 200': (r) => r.status === 200,
      'has product id': (r) => r.json('id') !== null,
      'has product title': (r) => r.json('title') !== null,
    });

    sleep(1);
  });

  // Test 3: Search products
  group('GET /products/search', function () {
    const response = http.get('https://dummyjson.com/products/search?q=phone');
    
    check(response, {
      'status is 200': (r) => r.status === 200,
      'has search results': (r) => r.json('products').length > 0,
    });

    sleep(1);
  });
}
