const TURNOS_MOCK = [
  {
    id: 1,
    medico: { nombre: 'Valentín', apellido: 'García', especialidad: 'Clínica Médica' },
    practica: { nombre: 'Consulta clínica general' },
    sede: { nombre: 'Sede Centro', direccion: 'Av. Corrientes 1234' },
    fechaHora: '2026-06-20T09:00:00',
    estado: 'CONFIRMADO',
    costo: 3500,
  },
  {
    id: 2,
    medico: { nombre: 'Laura', apellido: 'Méndez', especialidad: 'Cardiología' },
    practica: { nombre: 'Electrocardiograma' },
    sede: { nombre: 'Sede Norte', direccion: 'Av. Cabildo 890' },
    fechaHora: '2026-06-25T11:30:00',
    estado: 'RESERVADO',
    costo: 5200,
  },
  {
    id: 3,
    medico: { nombre: 'Valentín', apellido: 'García', especialidad: 'Clínica Médica' },
    practica: { nombre: 'Consulta clínica general' },
    sede: { nombre: 'Sede Centro', direccion: 'Av. Corrientes 1234' },
    fechaHora: '2026-05-10T10:00:00',
    estado: 'REALIZADO',
    costo: 3500,
  },
  {
    id: 4,
    medico: { nombre: 'Roberto', apellido: 'Sosa', especialidad: 'Dermatología' },
    practica: { nombre: 'Consulta dermatológica' },
    sede: { nombre: 'Sede Sur', direccion: 'Av. Rivadavia 4500' },
    fechaHora: '2026-04-18T15:00:00',
    estado: 'CANCELADO',
    costo: 4000,
  },
  {
    id: 5,
    medico: { nombre: 'Laura', apellido: 'Méndez', especialidad: 'Cardiología' },
    practica: { nombre: 'Holter de ritmo' },
    sede: { nombre: 'Sede Norte', direccion: 'Av. Cabildo 890' },
    fechaHora: '2026-03-05T08:30:00',
    estado: 'REALIZADO',
    costo: 8000,
  },
];

export default TURNOS_MOCK;
