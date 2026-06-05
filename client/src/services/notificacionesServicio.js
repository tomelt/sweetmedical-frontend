// TODO: Reemplazar por axios cuando integres el backend
// import axios from 'axios';
// const API = process.env.REACT_APP_API_URL;

import { obtenerNotificacionesPorUsuario } from '../mockdata/notificacionesMock';

export function obtenerNotificacionesServicio(nombreUsuario) {
  // return axios.get(API + '/notificaciones', { params: { destinatario: nombreUsuario } }).then(r => r.data);
  return Promise.resolve(obtenerNotificacionesPorUsuario(nombreUsuario));
}

export function marcarLeidaServicio(id) {
  // return axios.patch(API + '/notificaciones/' + id, { leida: true });
  return Promise.resolve({ id, leida: true });
}

export function marcarTodasLeidasServicio(nombreUsuario) {
  // return axios.patch(API + '/notificaciones/marcar-todas', { destinatario: nombreUsuario });
  return Promise.resolve(true);
}
