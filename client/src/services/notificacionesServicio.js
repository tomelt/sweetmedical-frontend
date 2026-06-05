// TODO: Reemplazar por axios cuando integres el backend
// import axios from 'axios';
// const API = process.env.REACT_APP_API_URL;

import { obtenerNotificacionesPorUsuario } from '../mockdata/notificacionesMock';

export function obtenerNotificacionesServicio(nombreUsuario) {
  // TODO axios
  return Promise.resolve(obtenerNotificacionesPorUsuario(nombreUsuario));
}

export function marcarLeidaServicio(id) {
  // TODO axios
  return Promise.resolve({ id, leida: true });
}

export function marcarTodasLeidasServicio(nombreUsuario) {
  // TODO axios
  return Promise.resolve(true);
}
