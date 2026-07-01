import { useState, useEffect } from 'react';
import { obtenerMisTurnosServicio, cancelarTurnoServicio } from '../services/turnosServicio';

function useMisTurnos(usuarioId) {
  const [turnos, setTurnos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [cancelando, setCancelando] = useState(null);

  useEffect(() => {
    setCargando(true);
    obtenerMisTurnosServicio(usuarioId)
      .then((datos) => {
        setTurnos(datos);
        setCargando(false);
      })
      .catch(() => {
        setError('No se pudieron cargar los turnos.');
        setCargando(false);
      });
  }, [usuarioId]);

  const pendientes = turnos.filter((t) => t.estado === 'RESERVADO');
  const proximos   = turnos.filter((t) => t.estado === 'CONFIRMADO');
  const pasados    = turnos.filter((t) => t.estado === 'REALIZADO');
  const cancelados = turnos.filter((t) => t.estado === 'CANCELADO');

  const cancelarTurno = (turnoId, motivo) => {
    setCancelando(turnoId);
    cancelarTurnoServicio(turnoId, motivo, usuarioId)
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

  return { pendientes, proximos, pasados, cancelados, cargando, error, cancelando, cancelarTurno };
}

export default useMisTurnos;
