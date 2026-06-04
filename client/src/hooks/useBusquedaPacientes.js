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
    if (termino.length === 0) {
      setResultados([]);
      return;
    }
    buscarPacientesServicio(termino)
      .then((datos) => setResultados(datos));
  };

  const seleccionarPaciente = (paciente) => {
    setCargando(true);
    setSeleccionado(paciente);
    obtenerHistorialServicio(paciente.id)
      .then((turnos) => {
        setHistorial(turnos);
        setCargando(false);
      });
  };

  return { busqueda, buscar, resultados, seleccionado, historial, cargando, seleccionarPaciente };
}

export default useBusquedaPacientes;
