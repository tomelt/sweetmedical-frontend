import { useState, useEffect } from 'react';
import { useAutenticacion } from '../context/ContextoAutenticacion';
import { obtenerNotificacionesServicio, marcarLeidaServicio, marcarTodasLeidasServicio } from '../services/notificacionesServicio';

function useNotificaciones() {
    const { usuario } = useAutenticacion();
    const [notificaciones, setNotificaciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!usuario) return;
        obtenerNotificacionesServicio(usuario.id)
            .then((data) => { setNotificaciones(data); setCargando(false); })
            .catch((err) => { setError(err.message); setCargando(false); });
    }, [usuario]);

    const noLeidas = notificaciones.filter((n) => !n.leida).length;

    const marcarComoLeida = (id) => {
        marcarLeidaServicio(usuario.id, id).then(() => {
            setNotificaciones((prev) => prev.map((n) => 
                n._id === id ? { ...n, leida: true, fechaHoraLeida: new Date().toISOString() } : n
            ));
        });
    };

    const marcarTodasComoLeidas = () => {
        marcarTodasLeidasServicio(usuario.id).then(() => {
            const ahora = new Date().toISOString();
            setNotificaciones((prev) => prev.map((n) => 
                ({ ...n, leida: true, fechaHoraLeida: n.fechaHoraLeida || ahora })
            ));
        });
    };

    return { notificaciones, noLeidas, cargando, error, marcarComoLeida, marcarTodasComoLeidas };
}

export default useNotificaciones;
