// TODO: Reemplazar por llamadas al backend con axios
// import axios from 'axios';
// const API_URL = process.env.REACT_APP_API_URL;

import TURNOS_MOCK from '../mockdata/turnosMock';

export function obtenerMisTurnosServicio(pacienteId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Cuando integres el backend:
      // return axios.get(`${API_URL}/turnos/paciente/${pacienteId}`)
      //   .then((respuesta) => respuesta.data);
      resolve(TURNOS_MOCK);
    }, 400);
  });
}

export function cancelarTurnoServicio(turnoId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Cuando integres el backend:
      // return axios.patch(`${API_URL}/turnos/${turnoId}/cancelar`)
      //   .then((respuesta) => respuesta.data);
      resolve({ id: turnoId, estado: 'CANCELADO' });
    }, 300);
  });
}
