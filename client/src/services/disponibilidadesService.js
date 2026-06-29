import api from '../utils/api';

const API_BASE_URL = process.env.REACT_APP_API_URL;

//TODO: VER DE DONDE SACO EL ID
//MAP LA RESPONSE??

// GETS ---------------------------------------------------------------------------------------------------------------------
export const getDisponibilidades = (medicoId) => {
    return api.get(`/medicos/${medicoId}/disponibilidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching disponibilidades", error);
            throw error;
        })
}

export const getSedes = (medicoId) => {
    return api.get(`/sedes`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching sedes", error);
            throw error;
        })
}

// POSTS --------------------------------------------------------------------------------------------------------------------------------
export const postDisponibilidad = (medicoId, disponibilidad) => {
    return api.post(
        `/medicos/${medicoId}/disponibilidades`,
        disponibilidad,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error posting disponibilidad", error);
            throw error;
        })
}

// DELETE -----------------------------------------------------------------------------------------------
export const deleteDisponibilidad = (medicoId, disponibilidadId) => {
    return api.delete(`/medicos/${medicoId}/disponibilidades/${disponibilidadId}`, { headers: { 'Cache-Control': 'no-cache' } })
        .catch((error) => {
            console.error("Error deleting disponibilidad", error);
            throw error;
        })
}

// UPDATE ----------------------------------------------------------------------------------------------------
export const patchDisponibilidad = (medicoId, disponibilidadId, disponibilidadModificada) => {
    return api.patch(
        `/medicos/${medicoId}/disponibilidades/${disponibilidadId}`,
        disponibilidadModificada,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error updating disponibilidad", error);
            throw error;
        })
}