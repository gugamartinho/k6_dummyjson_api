import { check } from 'k6';

export function checkStatus200(response) {
  return check(response, {
    'status is 200': (r) => r.status === 200,
  });
}

export function checkResponseTime(response, maxMs = 1000) {
  return check(response, {
    [`response time < ${maxMs}ms`]: (r) => r.timings.duration < maxMs,
  });
}

export function checkJsonFieldExists(response, fieldPath) {
  return check(response, {
    [`has ${fieldPath}`]: (r) => r.json(fieldPath) !== null,
  });
}

export function checkJsonArrayNotEmpty(response, fieldPath) {
  return check(response, {
    [`${fieldPath} exists and is not empty`]: (r) => {
      const value = r.json(fieldPath);
      return Array.isArray(value) && value.length > 0;
    },
  });
}
