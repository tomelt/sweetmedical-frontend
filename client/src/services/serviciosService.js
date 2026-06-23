import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL;

// GET ------------------------------------------------------------------------------------------------
export const getEspecialidades = (medicoId) => {

    return axios.get(`${API_BASE_URL}/medicos/${medicoId}/especialidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching especialidades", error);
            throw error;
        })
}

export const getPracticas = (medicoId) => {

    return axios.get(`${API_BASE_URL}/medicos/${medicoId}/practicas`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching practicas", error);
            throw error;
        })
}

export const getEspecialidadesSistema = () => {

    return axios.get(`${API_BASE_URL}/servicios/especialidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching especialidades del sistema", error);
            throw error;
        })
}

//POST ------------------------------------------------------------------------------------------------
export const postEspecialidad = (medicoId, body) => {

    return axios.post(`${API_BASE_URL}/medicos/${medicoId}/especialidades`,
        body,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error posting especialidad", error);
            throw error;
        })
}

export const postPractica = (medicoId, body) => {

    console.log('route:', `${API_BASE_URL}/medicos/${medicoId}/practicas` );

    return axios.post(`${API_BASE_URL}/medicos/${medicoId}/practicas`,
        body,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error posting practica", error);
            throw error;
        })
}

//DELETE ----------------------------------------------------------------------------------------------
export const deleteEspecialidad = (medicoId, especialidadId) => {

    return axios.delete(`${API_BASE_URL}/medicos/${medicoId}/especialidades/${especialidadId}`, { headers: { 'Cache-Control': 'no-cache' } })
        .catch((error) => {
            console.error("Error deleting especialidad", error);
            throw error;
        })
}

export const deletePractica = (medicoId, practicaId) => {

    return axios.delete(`${API_BASE_URL}/medicos/${medicoId}/practicas/${practicaId}`, { headers: { 'Cache-Control': 'no-cache' } })
        .catch((error) => {
            console.error("Error deleting practica ", error);
            throw error;
        })
}

//PATCH -----------------------------------------------------------------------------------------------
export const patchPractica = (medicoId, practicaId, practicaModificada) => {

    console.log('route:', `${API_BASE_URL}/medicos/${medicoId}/practicas/${practicaId}` );

    return axios.patch(
        `${API_BASE_URL}/medicos/${medicoId}/practicas/${practicaId}`,
        practicaModificada,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error updating practica", error);
            throw error;
        })
}
