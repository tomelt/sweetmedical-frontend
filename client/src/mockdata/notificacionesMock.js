const NOTIFICACIONES_MOCK = [
  {
    id: 1,
    tipo: 'confirmacion',
    titulo: 'Turno confirmado',
    mensaje: 'Tu turno con Dr. Valentín García para el 10/06 a las 09:00 fue confirmado.',
    fecha: '2026-06-03T14:30:00',
    leida: false,
  },
  {
    id: 2,
    tipo: 'recordatorio',
    titulo: 'Recordatorio de turno',
    mensaje: 'Recordá que mañana tenés un turno de Clínica Médica a las 10:30.',
    fecha: '2026-06-02T18:00:00',
    leida: false,
  },
  {
    id: 3,
    tipo: 'cancelacion',
    titulo: 'Turno cancelado',
    mensaje: 'El turno del 05/06 con Dra. López fue cancelado. Podés reprogramarlo.',
    fecha: '2026-06-01T11:15:00',
    leida: true,
  },
  {
    id: 4,
    tipo: 'confirmacion',
    titulo: 'Turno confirmado',
    mensaje: 'Tu turno de Dermatología para el 15/06 a las 14:00 fue confirmado.',
    fecha: '2026-05-30T09:00:00',
    leida: true,
  },
  {
    id: 5,
    tipo: 'sistema',
    titulo: 'Bienvenido a Sweet Medical',
    mensaje: 'Tu cuenta fue creada exitosamente. Ya podés buscar turnos y reservar.',
    fecha: '2026-05-28T10:00:00',
    leida: true,
  },
];

export function obtenerNotificaciones() {
  return [...NOTIFICACIONES_MOCK];
}

export function contarNoLeidas() {
  return NOTIFICACIONES_MOCK.filter((n) => !n.leida).length;
}
