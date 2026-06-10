import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const turnosService = {
    getTurnosDisponibles({ medicoId, practicaId, sedeId, fechaDesde, fechaHasta }) {
        const params = {};
        if (medicoId) params.medicoId = medicoId;
        if (practicaId) params.practicaId = practicaId;
        if (sedeId) params.sedeId = sedeId;
        if (fechaDesde) params.fechaDesde = fechaDesde;
        if (fechaHasta) params.fechaHasta = fechaHasta;

        return axios.get(`${API_URL}/turnos/disponibles`, { params })
            .then(res => res.data);
    }
};

export default turnosService;