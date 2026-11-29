import { createContext, useReducer, useEffect } from 'react';
import axios from 'axios';

export const InventarioContext = createContext();

const API_URL =
  "https://control-inventario-metalmecanico.onrender.com/api/v1/inventario/movimiento";

const initialState = {
  movimientos: [],
  cargando: false,
  error: null,
  mensaje: '',
};

function inventarioReducer(state, action) {
  switch (action.type) {
    case 'CARGANDO':
      return { ...state, cargando: true, error: null, mensaje: '' };
    case 'CARGAR_MOVIMIENTOS_EXITO':
      return { ...state, cargando: false, movimientos: action.payload };
    case 'AGREGAR_MOVIMIENTO_EXITO':
      return {
        ...state,
        cargando: false,
        mensaje: action.payload,
      };
    case 'ERROR':
      return { ...state, cargando: false, error: action.payload };
    default:
      return state;
  }
}

export function InventarioProvider({ children }) {
  const [state, dispatch] = useReducer(inventarioReducer, initialState);

  const obtenerMovimientos = async () => {
    dispatch({ type: 'CARGANDO' });
    try {
      const response = await axios.get(API_URL);
      dispatch({ type: 'CARGAR_MOVIMIENTOS_EXITO', payload: response.data });
    } catch (err) {
      dispatch({
        type: 'ERROR',
        payload: err.response?.data?.error || 'Error al consultar el inventario',
      });
    }
  };

  const registrarMovimiento = async (nuevoMovimiento) => {
    dispatch({ type: 'CARGANDO' });
    try {
      const response = await axios.post(API_URL, nuevoMovimiento);
      dispatch({
        type: 'AGREGAR_MOVIMIENTO_EXITO',
        payload: response.data.mensaje || '¡Guardado con éxito!',
      });
      await obtenerMovimientos();
      return true;
    } catch (err) {
      dispatch({
        type: 'ERROR',
        payload: err.response?.data?.error || 'Error al registrar el movimiento',
      });
      return false;
    }
  };

  useEffect(() => {
    obtenerMovimientos();
  }, []);

  return (
    <InventarioContext.Provider
      value={{
        movimientos: state.movimientos,
        cargando: state.cargando,
        error: state.error,
        mensaje: state.mensaje,
        registrarMovimiento,
        obtenerMovimientos,
      }}
    >
      {children}
    </InventarioContext.Provider>
  );
}