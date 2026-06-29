
import api from '../utils/api';

export function buscarPacientesServicio(busqueda) {
    // TODO axios - ver si el back soporta query param de búsqueda
    return api.get(`/pacientes`, { params: { busqueda } })
        .then(res => res.data);
}

export function obtenerHistorialServicio(pacienteId) {
    // TODO axios
    return api.get(`/pacientes/${pacienteId}/turnos`)
        .then(res => res.data);
}