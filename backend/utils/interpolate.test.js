const interpolate = require('./interpolate');

test('interpolates between two prices correctly', () => {
  const result = interpolate(20, 10, 1.0, 30, 2.0);
  expect(result).toBeCloseTo(1.5);
});

test('returns lower price when timestamp matches before', () => {
  const result = interpolate(10, 10, 1.0, 30, 2.0);
  expect(result).toBe(1.0);
});

test('returns higher price when timestamp matches after', () => {
  const result = interpolate(30, 10, 1.0, 30, 2.0);
  expect(result).toBe(2.0);
});
