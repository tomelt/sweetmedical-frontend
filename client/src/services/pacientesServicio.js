
import api from '../utils/api';

export function buscarPacientesServicio(busqueda) {
  return api.get(`/pacientes`, { params: { busqueda } })
    .then(res => res.data.map(p => ({
      ...p,
      id: p._id ?? p.id  // ← normalizás el id
    })));
}

export function obtenerHistorialServicio(pacienteId) {
    // TODO axios
    return api.get(`/pacientes/${pacienteId}/turnos`)
        .then(res => res.data);
}