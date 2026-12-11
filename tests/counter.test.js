const { add } = require('../src/counter');

describe('counter', () => {
  test('adds two numbers', () => {
    expect(add(1, 2)).toBe(3);
  });
});
