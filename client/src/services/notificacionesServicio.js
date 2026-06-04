// TODO: Reemplazar por axios cuando se integre el backend
// import axios from 'axios';
// const API_URL = process.env.REACT_APP_API_URL;

import { obtenerNotificaciones as obtenerMock } from '../mockdata/notificacionesMock';

export function obtenerNotificacionesServicio() {
  // integracion con axios

  return Promise.resolve(obtenerMock());
}

export function marcarLeidaServicio(id) {
  // integracion con axios

  return Promise.resolve({ id, leida: true });
}

export function marcarTodasLeidasServicio() {
  // integracion con axios

  return Promise.resolve(true);
}
