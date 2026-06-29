import api from '../utils/api';

export function obtenerMisTurnosServicio(pacienteId) {
    return api.get(`/pacientes/${pacienteId}/turnos`)
        .then(res => res.data);
}

export function cancelarTurnoServicio(turnoId) {
    return api.patch(`/turnos/${turnoId}`, {
        estado: 'CANCELADO',
        motivo: 'Cancelado por el paciente',
        usuarioId: turnoId
    })
    .then(res => res.data);
}