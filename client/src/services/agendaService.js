import api from '../utils/api';

// TODO: VER DE DONDE SACO EL ID DEL MEDICO
export function obtenerAgendaMedico(medicoId) {
    return api.get(`/medicos/${medicoId}/turnos`)
        .then(res => res.data);
}

export function marcarTurnoRealizado(idTurno, usuarioId) {
    return api.patch(`/turnos/${idTurno}`, {
        estado: 'REALIZADO',
        motivo: 'Turno realizado',
        usuarioId: usuarioId
    }).then(res => res.data);
}

export function cancelarTurnoAgenda(idTurno, usuarioId) {
    return api.patch(`/turnos/${idTurno}`, {
        estado: 'CANCELADO',
        motivo: 'Cancelado por el médico',
        usuarioId: usuarioId
    }).then(res => res.data);
}