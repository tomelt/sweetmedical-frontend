import axiosApi from '../config/axiosConfig';

export function obtenerAgendaMedico(medicoId) {
    return axiosApi.get(`/medicos/${medicoId}/turnos`)
        .then(res => res.data);
}

export function confirmarTurnoAgenda(idTurno, usuarioId) {
    return axiosApi.patch(`/turnos/${idTurno}`, {
        estado: 'CONFIRMADO',
        motivo: 'Confirmado por el médico',
        usuarioId: usuarioId
    }).then(res => res.data);
}

export function marcarTurnoRealizado(idTurno, usuarioId, motivo) {
    return axiosApi.patch(`/turnos/${idTurno}`, {
        estado: 'REALIZADO',
        motivo: motivo,
        usuarioId: usuarioId
    }).then(res => res.data);
}

export function cancelarTurnoAgenda(idTurno, usuarioId, motivo) {
    return axiosApi.patch(`/turnos/${idTurno}`, {
        estado: 'CANCELADO',
        motivo: 'Cancelado por el médico',
        usuarioId: usuarioId
    }).then(res => res.data);
}