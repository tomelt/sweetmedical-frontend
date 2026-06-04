import { USUARIOS_MOCK } from '../mockdata/datosMock.js';

export function camposVacios(...campos) {
  return campos.some(campo => !campo || campo.trim() === '');
}

export function crearTemporizador(callback, segundos) {
  return setTimeout(callback, segundos * 1000);
}

export function obtenerSaludo() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Buenos días';
  if (hora < 18) return 'Buenas tardes';
  return 'Buenas noches';
}

export function obtenerPrimerNombre(nombreCompleto) {
  if (!nombreCompleto) return 'Usuario';
  return nombreCompleto.split(' ')[0];
}


export function buscarUsuario(nombreUsuario, contrasena) {
  const usuario = USUARIOS_MOCK.find(
    (u) => u.nombreUsuario === nombreUsuario && u.contrasena === contrasena
  );

  if (!usuario) return null;

  const { contrasena: _, ...usuarioSinContrasena } = usuario;
  return usuarioSinContrasena;
}
