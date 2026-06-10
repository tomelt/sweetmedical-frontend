export const MOCK_TURNOS = Array.from({ length: 24 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + Math.floor(i / 3) + 1);
    date.setHours(8 + (i % 8), (i % 2) * 30, 0);

    const medicos = [
        { id: 'med-1', nombre: 'Dr. Roberto Fernández' },
        { id: 'med-2', nombre: 'Dra. Ana Martínez' },
        { id: 'med-3', nombre: 'Dr. Luis Gómez' },
        { id: 'med-4', nombre: 'Dra. Carolina Ruiz' },
    ];
    const practicas = [
        { id: 'pra-1', nombre: 'Electrocardiograma', duracionMins: 30 },
        { id: 'pra-2', nombre: 'Radiografía', duracionMins: 20 },
        { id: 'pra-3', nombre: 'Ecografía', duracionMins: 45 },
    ];
    const sedes = [
        { id: 'sede-1', nombre: 'Sede Central' },
        { id: 'sede-2', nombre: 'Sede Norte' },
        { id: 'sede-3', nombre: 'Sede Sur' },
        { id: 'sede-4', nombre: 'Sede Oeste' },
    ];
    const costos = [0, 1500, 2800, 5000, 3200, 800];

    return {
        fechaYHora: date.toISOString(),
        costo: costos[i % costos.length],
        medico: medicos[i % medicos.length],
        practica: practicas[i % practicas.length],
        sede: sedes[i % sedes.length],
    };
});

export const MOCK_MEDICOS = [
    { id: 'med-1', nombre: 'Dr. Roberto Fernández' },
    { id: 'med-2', nombre: 'Dra. Ana Martínez' },
    { id: '6a295de96a32c3bf93a12ca4', nombre: 'Dr. Carlos Perez' },
    { id: '6a295f1e6a32c3bf93a12caf', nombre: 'Dr. Jose García' },
];

export const MOCK_PRACTICAS = [
    { id: '6a295e086a32c3bf93a12ca7', nombre: 'Electrocardiograma', duracionMins: 30 },
    { id: '6a29739c02ae4c841904a339', nombre: 'Radiografía', duracionMins: 20 },
    { id: 'pra-3', nombre: 'Ecografía', duracionMins: 45 },
];

export const MOCK_SEDES = [
    { id: 'sede-1', nombre: 'Sede Central' },
    { id: 'sede-2', nombre: 'Sede Norte' },
    { id: 'sede-3', nombre: 'Sede Sur' },
    { id: 'sede-4', nombre: 'Sede Oeste' },
    { id: '6a295dec6a32c3bf93a12ca5', nombre: 'Sede Av.StaFe' },
    { id: '6a2997b305711e8dfa59169b', nombre: 'Sede Av.Rivadavia' },

];