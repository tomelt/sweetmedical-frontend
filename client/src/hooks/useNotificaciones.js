import { useState, useEffect } from 'react';
import {
  obtenerNotificacionesServicio,
  marcarLeidaServicio,
  marcarTodasLeidasServicio,
} from '../services/notificacionesServicio';

function useNotificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerNotificacionesServicio()
      .then((data) => {
        setNotificaciones(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  const noLeidas = notificaciones.filter((n) => !n.leida).length;

  const marcarComoLeida = (id) => {
    marcarLeidaServicio(id)
      .then(() => {
        setNotificaciones((prev) =>
          prev.map((n) => (n.id === id ? { ...n, leida: true } : n))
        );
      });
  };

  const marcarTodasComoLeidas = () => {
    marcarTodasLeidasServicio()
      .then(() => {
        setNotificaciones((prev) => prev.map((n) => ({ ...n, leida: true })));
      });
  };

  return { notificaciones, noLeidas, cargando, error, marcarComoLeida, marcarTodasComoLeidas };
}

export default useNotificaciones;
