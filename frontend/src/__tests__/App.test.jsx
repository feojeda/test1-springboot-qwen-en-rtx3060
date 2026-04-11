import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

jest.mock('../services/api', () => ({
  hello: jest.fn()
}));

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders component with button and title', () => {
    render(<App />);
    
    expect(screen.getByText('Spring Boot API')).toBeInTheDocument();
    expect(screen.getByText('Obtener Respuesta')).toBeInTheDocument();
  });

  test('displays loading state while fetching', async () => {
    const { hello } = require('@/services/api');
    hello.mockResolvedValue('Hola mundo');
    
    render(<App />);
    fireEvent.click(screen.getByText('Obtener Respuesta'));
    
    expect(screen.getByText('Cargando...')).toBeInTheDocument();
    expect(screen.queryByText('Hola mundo')).not.toBeInTheDocument();
  });

  test('displays response after successful fetch', async () => {
    const { hello } = require('@/services/api');
    hello.mockResolvedValue('Hola mundo');
    
    render(<App />);
    fireEvent.click(screen.getByText('Obtener Respuesta'));
    
    await waitFor(() => {
      expect(screen.getByText('Hola mundo')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Obtener Respuesta')).toBeInTheDocument();
  });

  test('displays error message when fetch fails', async () => {
    const { hello } = require('@/services/api');
    hello.mockRejectedValue(new Error('Network error'));
    
    render(<App />);
    fireEvent.click(screen.getByText('Obtener Respuesta'));
    
    await waitFor(() => {
      expect(screen.getByText(/Error: Network error/)).toBeInTheDocument();
    });
    
    expect(screen.getByText('Obtener Respuesta')).toBeInTheDocument();
  });

  test('button is disabled while loading', async () => {
    const { hello } = require('@/services/api');
    hello.mockResolvedValue('Hola mundo');
    
    render(<App />);
    const button = screen.getByText('Obtener Respuesta');
    
    expect(button).not.toBeDisabled();
    
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Cargando...')).toBeInTheDocument();
      expect(button).toBeDisabled();
    });
  });
});
