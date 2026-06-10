import { useState, useEffect } from 'react';
import { obtenerMisTurnosServicio, cancelarTurnoServicio } from '../services/turnosServicio';

function useMisTurnos(pacienteId) {
  const [turnos, setTurnos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [cancelando, setCancelando] = useState(null);

  useEffect(() => {
    setCargando(true);
    obtenerMisTurnosServicio(pacienteId)
      .then((datos) => {
        setTurnos(datos);
        setCargando(false);
      })
      .catch(() => {
        setError('No se pudieron cargar los turnos.');
        setCargando(false);
      });
  }, [pacienteId]);

  const proximos = turnos.filter(
    (t) => (t.estado === 'RESERVADO' || t.estado === 'CONFIRMADO') && new Date(t.fechaHora) >= new Date()
  );
  const pasados = turnos.filter(
    (t) => t.estado === 'REALIZADO' || (t.estado !== 'CANCELADO' && new Date(t.fechaHora) < new Date())
  );
  const cancelados = turnos.filter((t) => t.estado === 'CANCELADO');

  const cancelarTurno = (turnoId) => {
    setCancelando(turnoId);
    cancelarTurnoServicio(turnoId)
      .then(() => {
        setTurnos((prev) =>
          prev.map((t) => (t.id === turnoId ? { ...t, estado: 'CANCELADO' } : t))
        );
        setCancelando(null);
      })
      .catch(() => {
        setError('No se pudo cancelar el turno.');
        setCancelando(null);
      });
  };

  return { proximos, pasados, cancelados, cargando, error, cancelando, cancelarTurno };
}

export default useMisTurnos;
