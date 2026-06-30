import api from '../utils/api';

const turnosService = {
    getTurnosDisponibles({ userId, medicoId, practicaId, sedeId, fechaDesde, fechaHasta }) {
        const params = { userId };
        if (medicoId) params.medicoId = medicoId;
        if (practicaId) params.practicaId = practicaId;
        if (sedeId) params.sedeId = sedeId;
        if (fechaDesde) params.fechaDesde = fechaDesde;
        if (fechaHasta) params.fechaHasta = fechaHasta;
        return api.get(`/turnos/disponibles`, { params })
            .then(res => res.data);
    },
    
    reservar({ userId, medico, practica, sede, fechaHora }) {
        return api.post('/turnos', { medico, practica, sede, fechaHora }, { params: { userId } })
            .then(res => res.data);
    }
};


export default turnosService;