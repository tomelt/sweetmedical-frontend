const USUARIOS_MOCK = [
  {
    id: 1,
    usuario: 'paciente1',
    contrasena: '1234',
    dni: 46958843,
    nombre: 'Lautaro',
    apellido: 'Tomé',
    obraSocial: 'OSDE',
    plan: '310',
    rol: 'paciente',
  },
  {
    id: 2,
    usuario: 'medico1',
    contrasena: '1234',
    matricula: 'MN 54321',
    nombre: 'Valentín García',
    especialidades: ['Clínica Médica', 'Medicina General'],
    practicas: [],
    sedes: [],
    disponibilidades: [],
    rol: 'medico',
  },
];

export function buscarUsuario(nombreUsuario, contrasena) {
  const usuario = USUARIOS_MOCK.find(
    (u) => u.usuario === nombreUsuario && u.contrasena === contrasena
  );

  if (!usuario) return null;

  const { contrasena: _, ...usuarioSinContrasena } = usuario;
  return usuarioSinContrasena;
}
