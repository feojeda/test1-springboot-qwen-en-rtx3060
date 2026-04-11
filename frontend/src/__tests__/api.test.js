import { hello } from '../services/api';

describe('API Service', () => {
  test('calls fetch with correct URL', async () => {
    const mockResponse = { 
      ok: true,
      status: 200,
      text: jest.fn().mockResolvedValue('Hola mundo')
    };
    const mockFetch = jest.fn(() => Promise.resolve(mockResponse));
    
    global.fetch = mockFetch;
    
    const result = await hello();
    
    expect(fetch).toHaveBeenCalledWith('http://localhost:8080/', { method: 'GET' });
    expect(result).toBe('Hola mundo');
  });

  test('returns text response', async () => {
    const mockResponse = { text: jest.fn().mockResolvedValue('Test response') };
    const mockFetch = jest.fn(() => Promise.resolve(mockResponse));
    
    global.fetch = mockFetch;
    
    const result = await hello();
    
    expect(result).toBe('Test response');
  });

  test('throws error when fetch fails', async () => {
    const mockFetch = jest.fn(() => {
      throw new Error('Network error');
    });
    
    global.fetch = mockFetch;
    
    await expect(hello()).rejects.toThrow('Network error');
  });

  test('handles fetch that returns error text', async () => {
    const mockResponse = { text: jest.fn().mockResolvedValue('Error message') };
    const mockFetch = jest.fn(() => Promise.resolve(mockResponse));
    
    global.fetch = mockFetch;
    
    const result = await hello();
    
    expect(result).toBe('Error message');
  });
});
