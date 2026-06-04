// TODO: Reemplazar por axios cuando integres el backend
// import axios from 'axios';
// const API_URL = process.env.REACT_APP_API_URL;

import { filtrarPacientes as filtrarMock, obtenerHistorial as obtenerHistorialMock } from '../mockdata/pacientesMock';

export function buscarPacientesServicio(busqueda) {
  // integracion con axios

  return Promise.resolve(filtrarMock(busqueda));
}

export function obtenerHistorialServicio(pacienteId) {
  // integracion con axios

  return Promise.resolve(obtenerHistorialMock(pacienteId));
}
