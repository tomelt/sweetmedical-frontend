// TODO: Reemplazar por axios cuando integracion con backend
// import axios from 'axios';
// const API_URL = process.env.REACT_APP_API_URL;

import { buscarUsuario } from '../mockdata/datosMock';

export function iniciarSesionServicio(nombreUsuario, contrasena) {
  // Cuando integres el backend:
  // con axios

  return new Promise((resolve, reject) => {
    const usuario = buscarUsuario(nombreUsuario, contrasena);
    if (!usuario) reject(new Error('Credenciales inválidas'));
    else resolve(usuario);
  });
}
