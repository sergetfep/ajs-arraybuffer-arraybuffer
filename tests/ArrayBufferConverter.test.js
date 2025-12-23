import ArrayBufferConverter from '../src/ArrayBufferConverter';
import getBuffer from '../src/getBuffer';

test('should convert ArrayBuffer to string', () => {
  const converter = new ArrayBufferConverter();
  converter.load(getBuffer());

  const result = converter.toString();

  expect(result).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
});

test('should throw error if buffer is not loaded', () => {
  const converter = new ArrayBufferConverter();

  expect(() => converter.toString()).toThrow('Buffer is not loaded');
});
