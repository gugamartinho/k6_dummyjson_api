import { check } from 'k6';

export function checkProductsList(response) {
  return check(response, {
    'status is 200': (r) => r.status === 200,
    'has products array': (r) => r.json('products') !== null,
    'products count > 0': (r) => r.json('products').length > 0,
    'response time < 1000ms': (r) => r.timings.duration < 1000,
  });
}

export function checkProductDetail(response) {
  return check(response, {
    'status is 200': (r) => r.status === 200,
    'has product id': (r) => r.json('id') !== null,
    'has product title': (r) => r.json('title') !== null,
    'has price': (r) => r.json('price') !== null,
  });
}

export function checkProductSearch(response) {
  return check(response, {
    'status is 200': (r) => r.status === 200,
    'has search results': (r) => r.json('products').length > 0,
  });
}
