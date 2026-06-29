import api from '../utils/api';

export function obtenerNotificacionesServicio(usuarioId) {
    return api.get(`/usuarios/${usuarioId}/notificaciones`)
        .then(res => res.data);
}

export function marcarLeidaServicio(usuarioId, idNotificacion) {
    return api.patch(`/usuarios/${usuarioId}/notificaciones/${idNotificacion}`)
        .then(res => res.data);
}

export function marcarTodasLeidasServicio(usuarioId) {
    return api.get(`/usuarios/${usuarioId}/notificaciones`)
        .then(res => res.data)
        .then(notificaciones =>
            Promise.all(
                notificaciones
                    .filter(n => !n.leida)
                    .map(n => marcarLeidaServicio(usuarioId, n._id))
            )
        );
}