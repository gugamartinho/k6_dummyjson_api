import { checkStatus200, checkResponseTime, checkJsonArrayNotEmpty, checkJsonFieldExists } from './checks.js';

export function checkProductsList(response) {
  return (
    checkStatus200(response) &&
    checkResponseTime(response, 1000) &&
    checkJsonArrayNotEmpty(response, 'products')
  );
}

export function checkProductDetail(response) {
  return (
    checkStatus200(response) &&
    checkJsonFieldExists(response, 'id') &&
    checkJsonFieldExists(response, 'title') &&
    checkJsonFieldExists(response, 'price')
  );
}

export function checkProductSearch(response) {
  return (
    checkStatus200(response) &&
    checkJsonArrayNotEmpty(response, 'products')
  );
}
