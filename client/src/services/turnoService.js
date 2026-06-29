import api from '../utils/api';

const turnosService = {
    getTurnosDisponibles({ medicoId, practicaId, sedeId, fechaDesde, fechaHasta }) {
        const params = {};
        if (medicoId) params.medicoId = medicoId;
        if (practicaId) params.practicaId = practicaId;
        if (sedeId) params.sedeId = sedeId;
        if (fechaDesde) params.fechaDesde = fechaDesde;
        if (fechaHasta) params.fechaHasta = fechaHasta;
        return api.get(`/turnos/disponibles`, { params })
            .then(res => res.data);
    },
    
    reservar({ medico, paciente, practica, sede, fechaHora }) {
        return api.post(`/turnos`, { medico, paciente, practica, sede, fechaHora })
            .then(res => res.data);
    }
};


export default turnosService;