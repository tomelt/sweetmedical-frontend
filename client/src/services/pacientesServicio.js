// TODO: Reemplazar por axios cuando integracion con backend
// import axios from 'axios';
// const API = process.env.REACT_APP_API_URL;

import { filtrarPacientes as filtrarMock, obtenerHistorial as obtenerHistorialMock } from '../mockdata/pacientesMock';

export function buscarPacientesServicio(busqueda) {
  //TODO axios
  return Promise.resolve(filtrarMock(busqueda));
}

export function obtenerHistorialServicio(pacienteId) {
  //TODO axios
  return Promise.resolve(obtenerHistorialMock(pacienteId));
}
