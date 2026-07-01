import { useState } from 'react';
import { buscarPacientesServicio, obtenerHistorialServicio } from '../services/pacientesServicio';

function useBusquedaPacientes() {
  const [busqueda, setBusqueda] = useState('');
  const [resultados, setResultados] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(false);

  const buscar = (termino) => {
    setBusqueda(termino);
    if (termino.length === 0) { setResultados([]); return; }
    buscarPacientesServicio(termino)
      .then((datos) => setResultados(datos))
      .catch((err) => console.error('Error buscar:', err.response?.data));
  };

  const seleccionarPaciente = (paciente) => {
    setCargando(true);
    setSeleccionado(paciente);
    obtenerHistorialServicio(paciente.usuario) // ← cambiado de paciente.id a paciente.usuario
      .then((turnos) => { setHistorial(turnos); setCargando(false); })
      .catch((err) => { console.error('Error historial:', err.response?.data); setCargando(false); });
  };

  return { busqueda, buscar, resultados, seleccionado, historial, cargando, seleccionarPaciente };
}

export default useBusquedaPacientes;