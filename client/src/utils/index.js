export function camposVacios(...campos) {
  return campos.some(campo => !campo || campo.trim() === '');
}

export function crearTemporizador(callback, segundos) {
  return setTimeout(callback, segundos * 1000);
}