import { useState, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { InventarioProvider, InventarioContext } from './context/InventarioContext';
import './App.css';

const PROCESOS_PLANTA = [
  { id: 1, nombre: '1 - Fundición' },
  { id: 2, nombre: '2 - Mecanizado' },
  { id: 3, nombre: '3 - Tronzado' },
  { id: 4, nombre: '4 - Estañado' },
  { id: 5, nombre: '5 - Terminado' },
];

function VistaRegistro() {
  const { registrarMovimiento, cargando, mensaje, error } = useContext(InventarioContext);

  const [codigoBarras, setCodigoBarras] = useState('');
  const [idProceso, setIdProceso] = useState('1');
  const [cantidad, setCantidad] = useState('');
  const [tipoMovimiento, setTipoMovimiento] = useState('entrada');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const exito = await registrarMovimiento({
      codigo_barras: codigoBarras,
      id_proceso: parseInt(idProceso),
      cantidad: parseInt(cantidad),
      tipo_movimiento: tipoMovimiento,
    });

    if (exito) {
      setCodigoBarras('');
      setCantidad('');
    }
  };

  return (
    <div className="card">
      <h2>Registro de Movimiento en Planta</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <input
          type="text"
          placeholder="Código de Barras (ej. PAS-1002)"
          value={codigoBarras}
          onChange={(e) => setCodigoBarras(e.target.value)}
          required
        />

        <select value={idProceso} onChange={(e) => setIdProceso(e.target.value)}>
          {PROCESOS_PLANTA.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>

        <select value={tipoMovimiento} onChange={(e) => setTipoMovimiento(e.target.value)}>
          <option value="entrada">Entrada</option>
          <option value="salida">Salida</option>
        </select>

        <input
          type="number"
          placeholder="Cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          min="1"
          required
        />

        <button type="submit" disabled={cargando}>
          {cargando ? 'Guardando...' : 'Registrar Movimiento'}
        </button>
      </form>

      {mensaje && <p className="alerta-exito">{mensaje}</p>}
      {error && <p className="alerta-error">{error}</p>}
    </div>
  );
}

function VistaHistorial() {
  const { movimientos, cargando, error, obtenerMovimientos } = useContext(InventarioContext);

  const obtenerNombreProceso = (id) => {
    const encontrado = PROCESOS_PLANTA.find((p) => p.id === id);
    return encontrado ? encontrado.nombre : `Proceso #${id}`;
  };

  return (
    <div className="card">
      <div className="header-tabla">
        <h2>Historial y Alertas de Inventario</h2>
        <button onClick={obtenerMovimientos} className="btn-secundario">
          Actualizar
        </button>
      </div>

      {cargando && <p>Cargando movimientos desde Supabase...</p>}
      {error && <p className="alerta-error">{error}</p>}

      {!cargando && movimientos.length === 0 ? (
        <p>No hay movimientos registrados todavía.</p>
      ) : (
        <table className="tabla-inventario">
          <thead>
            <tr>
              <th>#</th>
              <th>Código de Barras</th>
              <th>Estación / Proceso</th>
              <th>Tipo</th>
              <th>Cantidad</th>
              <th>Estado Stock</th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((mov, index) => (
              <tr key={mov.id || mov.id_movimiento || index}>
                <td>{mov.id || mov.id_movimiento || index + 1}</td>
                <td><strong>{mov.codigo_barras}</strong></td>
                <td>{obtenerNombreProceso(mov.id_proceso)}</td>
                <td>{mov.tipo_movimiento || 'entrada'}</td>
                <td>{mov.cantidad}</td>
                <td>
                  {mov.cantidad <= 10 ? (
                    <span className="badge-bajo">Stock Bajo (Revisar)</span>
                  ) : (
                    <span className="badge-ok">Óptimo</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function App() {
  return (
    <InventarioProvider>
      <BrowserRouter>
        <div className="contenedor">
          <header className="navbar">
            <h1>Control de Inventario Metalmecánico</h1>
            <nav className="nav-links">
              <Link to="/">Registrar Movimiento</Link>
              <Link to="/historial">Historial y Alertas</Link>
            </nav>
          </header>

          <main>
            <Routes>
              <Route path="/" element={<VistaRegistro />} />
              <Route path="/historial" element={<VistaHistorial />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </InventarioProvider>
  );
}

export default App;