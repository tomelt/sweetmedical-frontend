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

export function obtenerPrimerNombre(usuario) {
  if (!usuario) return 'Usuario';
  if (usuario.apellido) return usuario.nombre;
  return usuario.nombre?.split(' ')[0] || 'Usuario';
}

export function formatearFecha(fechaISO) {
  const fecha = new Date(fechaISO);
  const hoy = new Date();
  const ayer = new Date(hoy);
  ayer.setDate(ayer.getDate() - 1);

  const esHoy = fecha.toDateString() === hoy.toDateString();
  const esAyer = fecha.toDateString() === ayer.toDateString();

  const hora = fecha.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

  if (esHoy) return `Hoy ${hora}`;
  if (esAyer) return `Ayer ${hora}`;

  return fecha.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }) + ` ${hora}`;
}

export function obtenerIniciales(nombre) {
  if (!nombre) return 'U';
  return nombre
    .split(' ')
    .map(p => p.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
