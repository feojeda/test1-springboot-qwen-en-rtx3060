const API_BASE_URL = 'http://localhost:8080';

export async function hello() {
  console.log('Fetching from:', `${API_BASE_URL}/`);
  const response = await fetch(`${API_BASE_URL}/`, {
    method: 'GET',
  });
  console.log('Response status:', response.status);
  return response.text();
}
