export function getRandomProductId() {
  return Math.floor(Math.random() * 30) + 1;
}

export function getRandomSearchQuery() {
  const queries = ['phone', 'laptop', 'camera', 'tablet', 'watch'];
  return queries[Math.floor(Math.random() * queries.length)];
}
