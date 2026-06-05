// TODO: Reemplazar por axios cuando integres el backend
// import axios from 'axios';
// const API = process.env.REACT_APP_API_URL;

import { filtrarPacientes as filtrarMock, obtenerHistorial as obtenerHistorialMock } from '../mockdata/pacientesMock';

export function buscarPacientesServicio(busqueda) {
  // return axios.get(API + '/medico/pacientes', { params: { busqueda } }).then(r => r.data);
  return Promise.resolve(filtrarMock(busqueda));
}

export function obtenerHistorialServicio(pacienteId) {
  // return axios.get(API + '/medico/pacientes/' + pacienteId + '/historial').then(r => r.data);
  return Promise.resolve(obtenerHistorialMock(pacienteId));
}
