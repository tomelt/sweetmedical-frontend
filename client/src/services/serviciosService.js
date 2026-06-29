import axiosApi from "../config/axiosConfig";

// GET ------------------------------------------------------------------------------------------------
export const getEspecialidades = (medicoId) => {

    return axiosApi.get(`/medicos/${medicoId}/especialidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

export const getPracticas = (medicoId) => {

    return axiosApi.get(`/medicos/${medicoId}/practicas`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

export const getEspecialidadesSistema = () => {

    return axiosApi.get(`/servicios/especialidades`, { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

//POST ------------------------------------------------------------------------------------------------
export const postEspecialidad = (medicoId, body) => {

    return axiosApi.post(`/medicos/${medicoId}/especialidades`,
        body,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

export const postPractica = (medicoId, body) => {

    return axiosApi.post(`/medicos/${medicoId}/practicas`,
        body,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}

//DELETE ----------------------------------------------------------------------------------------------
export const deleteEspecialidad = (medicoId, especialidadId) => {

    return axiosApi.delete(`/medicos/${medicoId}/especialidades/${especialidadId}`, { headers: { 'Cache-Control': 'no-cache' } })
}

export const deletePractica = (medicoId, practicaId) => {

    return axiosApi.delete(`/medicos/${medicoId}/practicas/${practicaId}`, { headers: { 'Cache-Control': 'no-cache' } })
}

//PATCH -----------------------------------------------------------------------------------------------
export const patchPractica = (medicoId, practicaId, practicaModificada) => {

    return axiosApi.patch(
        `/medicos/${medicoId}/practicas/${practicaId}`,
        practicaModificada,
        { headers: { 'Cache-Control': 'no-cache' } })
        .then((response) => {
            return response.data;
        })
}
