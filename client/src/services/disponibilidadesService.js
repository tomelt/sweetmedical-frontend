import axiosApi from "../config/axiosConfig";

// GETS ---------------------------------------------------------------------------------------------------------------------
export const getDisponibilidades = (medicoId) => {

    return axiosApi.get(`/medicos/${medicoId}/disponibilidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

export const getSedes = (medicoId) => {

    return axiosApi.get(`/sedes`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

// POSTS --------------------------------------------------------------------------------------------------------------------------------
export const postDisponibilidad = (medicoId, disponibilidad) => {

    return axiosApi.post(
        `/medicos/${medicoId}/disponibilidades`,
        disponibilidad,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

// DELETE -----------------------------------------------------------------------------------------------
export const deleteDisponibilidad = (medicoId, disponibilidadId) => {

    return axiosApi.delete(`/medicos/${medicoId}/disponibilidades/${disponibilidadId}`, { headers: { 'Cache-Control': 'no-cache' } })
}

// UPDATE ----------------------------------------------------------------------------------------------------
export const patchDisponibilidad = (medicoId, disponibilidadId, disponibilidadModificada) => {

    return axiosApi.patch(
        `/medicos/${medicoId}/disponibilidades/${disponibilidadId}`,
        disponibilidadModificada,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}