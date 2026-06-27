const DISPONIBILIDADES_MOCK = [
    {
        id: "1",
        diaSemana: "Viernes",
        horaDesde: "14:00",
        horaHasta: "17:00",
        sede: {
            id: 11,
            nombre: "Hospital Italiano de Buenos Aires",
            direccion: "Perón 4190, CABA"
        }
    },

    {
        id: "2",
        diaSemana: "Jueves",
        horaDesde: "13:00",
        horaHasta: "15:00",
        sede: {
            id: 12,
            nombre: "Sanatorium Mater Dei",
            direccion: "San Martín de Tours 2952, CABA"
        }
    },

    {
        id: "3",
        diaSemana: "Lunes",
        horaDesde: "8:00",
        horaHasta: "12:00",
        sede: {
            id: 13,
            nombre: "Hospital General de Agudos Dr. Fernández",
            direccion: "Av. Cerviño 3356, CABA"
        }
    },
    {
        id: "4",
        diaSemana: "Jueves",
        horaDesde: "17:00",
        horaHasta: "19:00",
        sede: {
            id: 13,
            nombre: "Hospital General de Agudos Dr. Fernández",
            direccion: "Av. Cerviño 3356, CABA"
        }
    },
     {
        id: "4",
        diaSemana: "Jueves",
        horaDesde: "19:00",
        horaHasta: "23:00",
        sede: {
            id:13,
            nombre: "Hospital General de Agudos Dr. Fernández",
            direccion: "Av. Cerviño 3356, CABA"
        }
    }
]

export function getDisponibilidades() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(DISPONIBILIDADES_MOCK);
        }, 2000);
    });
}

export default DISPONIBILIDADES_MOCK;
