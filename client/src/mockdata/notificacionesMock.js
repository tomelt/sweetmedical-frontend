const NOTIFICACIONES_MOCK = [
  { id: 1, destinatario: 'paciente1', remitente: 'Sweet Medical', mensaje: 'Tu turno con Dr. Valentín García para el 10/06 a las 09:00 fue confirmado.', fechaHoraCreacion: '2026-06-03T14:30:00', fechaHoraLeida: null, leida: false },
  { id: 2, destinatario: 'paciente1', remitente: 'Sweet Medical', mensaje: 'Recordá que mañana tenés un turno de Clínica Médica a las 10:30.', fechaHoraCreacion: '2026-06-02T18:00:00', fechaHoraLeida: null, leida: false },
  { id: 3, destinatario: 'paciente1', remitente: 'Dra. López', mensaje: 'El turno del 05/06 fue cancelado. Podés reprogramarlo.', fechaHoraCreacion: '2026-06-01T11:15:00', fechaHoraLeida: '2026-06-01T12:00:00', leida: true },
  { id: 4, destinatario: 'paciente1', remitente: 'Sweet Medical', mensaje: 'Tu cuenta fue creada exitosamente.', fechaHoraCreacion: '2026-05-28T10:00:00', fechaHoraLeida: '2026-05-28T10:05:00', leida: true },
  { id: 5, destinatario: 'medico1', remitente: 'Sweet Medical', mensaje: 'Nuevo turno: María García el 10/06 a las 09:00.', fechaHoraCreacion: '2026-06-03T14:30:00', fechaHoraLeida: null, leida: false },
  { id: 6, destinatario: 'medico1', remitente: 'Sweet Medical', mensaje: 'Carlos López canceló su turno del 12/06.', fechaHoraCreacion: '2026-06-02T09:00:00', fechaHoraLeida: '2026-06-02T09:30:00', leida: true },
];

export function obtenerNotificacionesPorUsuario(nombreUsuario) {
  return NOTIFICACIONES_MOCK.filter((n) => n.destinatario === nombreUsuario);
}
