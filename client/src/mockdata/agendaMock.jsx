export const ESTADOS_TURNO = {
  DISPONIBLE: 'DISPONIBLE',
  RESERVADO: 'RESERVADO',
  CONFIRMADO: 'CONFIRMADO',
  CANCELADO: 'CANCELADO',
  REALIZADO: 'REALIZADO',
};

export const agendaMock = [
  {
    id: 1,
    paciente: 'María García',
    documento: '32.456.789',
    servicio: 'Cardiología',
    sede: 'Sede Central',
    fecha: '2026-06-10',
    horaInicio: '09:00',
    horaFin: '09:30',
    estado: ESTADOS_TURNO.CONFIRMADO,
    motivo: 'Control anual',
  },
  {
    id: 2,
    paciente: 'Carlos López',
    documento: '28.111.222',
    servicio: 'Electrocardiograma',
    sede: 'Sede Central',
    fecha: '2026-06-10',
    horaInicio: '10:00',
    horaFin: '10:30',
    estado: ESTADOS_TURNO.RESERVADO,
    motivo: 'Dolor torácico',
  },
  {
    id: 3,
    paciente: 'Laura Sánchez',
    documento: '35.789.123',
    servicio: 'Cardiología',
    sede: 'Sede Norte',
    fecha: '2026-06-11',
    horaInicio: '14:00',
    horaFin: '14:30',
    estado: ESTADOS_TURNO.CONFIRMADO,
    motivo: 'Seguimiento',
  },
  {
    id: 4,
    paciente: 'Pedro Ramírez',
    documento: '30.654.987',
    servicio: 'Ergometría',
    sede: 'Sede Norte',
    fecha: '2026-06-11',
    horaInicio: '15:00',
    horaFin: '15:45',
    estado: ESTADOS_TURNO.CANCELADO,
    motivo: 'Cancelado por paciente',
  },
];

export function obtenerAgendaMock() {
  return agendaMock;
}