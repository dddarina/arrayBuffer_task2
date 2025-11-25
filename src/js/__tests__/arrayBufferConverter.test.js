import { ArrayBufferConverter, getBuffer} from "../ArrayBufferConverter ";

describe('ArrayBufferConverter', () => {
  let converter;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
  });

  test('should create ArrayBufferConverter instance', () => {
    expect(converter).toBeInstanceOf(ArrayBufferConverter);
  });

  test('should load buffer correctly', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    expect(converter.buffer).toBe(buffer);
  });

  test('should convert buffer to string correctly', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    const result = converter.toString();
    const expectedString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    expect(result).toBe(expectedString);
  });

  test('should throw error when toString called without loading buffer', () => {
    expect(() => {
      converter.toString();
    }).toThrow('Буфер не загружен');
  });

  test('should handle empty buffer', () => {
    const emptyBuffer = new ArrayBuffer(0);
    converter.load(emptyBuffer);
    const result = converter.toString();
    expect(result).toBe('');
  });

  test('should handle buffer with special characters', () => {
    const testString = 'Hello, 世界! 🚀';
    const buffer = (input => {
      const buffer = new ArrayBuffer(input.length * 2);
      const bufferView = new Uint16Array(buffer);
      for (let i = 0; i < input.length; i++) {
        bufferView[i] = input.charCodeAt(i);
      }
      return buffer;
    })(testString);
    
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe(testString);
  });
});

describe('getBuffer', () => {
  test('should return ArrayBuffer instance', () => {
    const buffer = getBuffer();
    expect(buffer).toBeInstanceOf(ArrayBuffer);
  });

  test('should create buffer with correct data', () => {
    const buffer = getBuffer();
    const converter = new ArrayBufferConverter();
    converter.load(buffer);
    const result = converter.toString();
    const expectedString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    expect(result).toBe(expectedString);
  });

  test('should have correct buffer length', () => {
    const buffer = getBuffer();
    const data = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    expect(buffer.byteLength).toBe(data.length * 2);
  });
});