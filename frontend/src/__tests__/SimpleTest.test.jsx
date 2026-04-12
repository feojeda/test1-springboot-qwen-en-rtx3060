import { render, screen } from '@testing-library/react';

describe('SimpleTests', () => {
  test('basic test passes', () => {
    expect(1 + 1).toBe(2);
  });

  test('string test passes', () => {
    expect('test').toBe('test');
  });

  test('object equality test', () => {
    const obj = { a: 1, b: 2 };
    expect(obj.a).toBe(1);
    expect(obj.b).toBe(2);
  });
});
