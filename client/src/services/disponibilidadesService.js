import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL;

//TODO: VER DE DONDE SACO EL ID
//MAP LA RESPONSE??

// GETS ---------------------------------------------------------------------------------------------------------------------
export const getDisponibilidades = (medicoId) => {

    return axios.get(`${API_BASE_URL}/medicos/${medicoId}/disponibilidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching disponibilidades", error);
            throw error;
        })
}

export const getSedes = (medicoId) => {

    return axios.get(`${API_BASE_URL}/sedes`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching disponibilidades", error);
            throw error;
        })

}
// POSTS --------------------------------------------------------------------------------------------------------------------------------
export const postDisponibilidad = (medicoId, disponibilidad) => {

    return axios.post(
        `${API_BASE_URL}/medicos/${medicoId}/disponibilidades`,
        disponibilidad,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error posting disponibilidades", error);
            throw error;
        })


}

// DELETE -----------------------------------------------------------------------------------------------
export const deleteDisponibilidad = (medicoId, disponibilidadId) => {

    return axios.delete(`${API_BASE_URL}/medicos/${medicoId}/disponibilidades/${disponibilidadId}`, { headers: { 'Cache-Control': 'no-cache' } })
        .catch((error) => {
            console.error("Error fetching disponibilidades", error);
            throw error;
        })
}

// UPDATE ----------------------------------------------------------------------------------------------------
export const patchDisponibilidad = (medicoId, disponibilidadId, disponibilidadModificada) => {

    return axios.patch(
        `${API_BASE_URL}/medicos/${medicoId}/disponibilidades/${disponibilidadId}`,
        disponibilidadModificada,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error fetching disponibilidades", error);
            throw error;
        })
}