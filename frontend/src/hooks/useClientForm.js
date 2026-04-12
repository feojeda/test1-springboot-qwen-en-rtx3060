import { useState, useCallback } from 'react';

export function useClientForm(initialData = { nombre: '', direccion: '', edad: '' }) {
  const [data, setData] = useState(initialData);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setData(prev => ({
      ...prev,
      [name]: name === 'edad' ? value : value
    }));
  }, []);

  const setNombre = useCallback((value) => {
    setData(prev => ({ ...prev, nombre: value }));
  }, []);

  const setDireccion = useCallback((value) => {
    setData(prev => ({ ...prev, direccion: value }));
  }, []);

  const setEdad = useCallback((value) => {
    setData(prev => ({ ...prev, edad: value }));
  }, []);

  const reset = useCallback(() => {
    setData(initialData);
  }, [initialData]);

  return {
    data,
    handleChange,
    setNombre,
    setDireccion,
    setEdad,
    reset
  };
}

export default useClientForm;
