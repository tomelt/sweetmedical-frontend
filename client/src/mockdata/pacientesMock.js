const PACIENTES_MOCK = [
  { id: 'p1', nombre: 'María', apellido: 'García', dni: '30.123.456', obraSocial: 'OSDE', plan: 'Plan 310' },
  { id: 'p2', nombre: 'Carlos', apellido: 'López', dni: '28.654.321', obraSocial: 'Swiss Medical', plan: 'Plan SMG20' },
  { id: 'p3', nombre: 'Laura', apellido: 'Sánchez', dni: '35.789.012', obraSocial: 'Galeno', plan: 'Plan Oro' },
];

const HISTORIAL_MOCK = {
  p1: [
    { id: 't1', fechaHora: '2026-05-15T10:00:00', especialidad: 'Cardiología', sede: 'Sede Central', estado: 'REALIZADO', notas: 'Control de rutina. Valores normales.' },
    { id: 't2', fechaHora: '2026-03-20T14:30:00', especialidad: 'Cardiología', sede: 'Sede Central', estado: 'REALIZADO', notas: 'Electrocardiograma. Sin anomalías.' },
    { id: 't3', fechaHora: '2026-01-10T09:00:00', especialidad: 'Clínica Médica', sede: 'Sede Norte', estado: 'CANCELADO', notas: '' },
  ],
  p2: [
    { id: 't4', fechaHora: '2026-06-10T11:00:00', especialidad: 'Cardiología', sede: 'Sede Central', estado: 'RESERVADO', notas: '' },
    { id: 't5', fechaHora: '2026-04-05T16:00:00', especialidad: 'Cardiología', sede: 'Sede Norte', estado: 'REALIZADO', notas: 'Ecocardiograma Doppler normal.' },
  ],
  p3: [
    { id: 't6', fechaHora: '2026-06-08T08:30:00', especialidad: 'Cardiología', sede: 'Sede Central', estado: 'CONFIRMADO', notas: '' },
  ],
};

export function obtenerPacientes() {
  return [...PACIENTES_MOCK];
}

export function obtenerHistorial(pacienteId) {
  return HISTORIAL_MOCK[pacienteId] || [];
}

export function filtrarPacientes(busqueda) {
  const termino = busqueda.toLowerCase();
  return PACIENTES_MOCK.filter(
    (p) =>
      p.nombre.toLowerCase().includes(termino) ||
      p.apellido.toLowerCase().includes(termino) ||
      p.dni.includes(busqueda)
  );
}
