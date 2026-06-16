import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL;

//TODO: VER DE DONDE SACO EL ID
//MAP LA RESPONSE??
export const getDisponibilidades = (medicoId) => {

    return  axios.get(`${API_BASE_URL}/medicos/${medicoId}/disponibilidades`, {headers: {'Cache-Control': 'no-cache'}})
            .then((response) => {
                return response.data;
            })
            .catch((error) => {
                console.error("Error fetching disponibilidades", error);
                throw error;
            })

}

