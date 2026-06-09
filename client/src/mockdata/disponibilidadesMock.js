const DISPONIBILIDADES_MOCK = [
    {
        id: "1",
        diaSemana: "Viernes",
        horaDesde: "14:00",
        horaHasta: "17:00",
        sede: {
            id:11,
            nombre: "Sede1",
            direccion: "Dir1"
        }
    },

    {
        id: "2",
        diaSemana: "Jueves",
        horaDesde: "13:00",
        horaHasta: "15:00",
        sede: {
            id:12,
            nombre: "Sede2",
            direccion: "Dir2"
        }
    },

    {
        id: "3",
        diaSemana: "Lunes",
        horaDesde: "8:00",
        horaHasta: "12:00",
        sede: {
            id:13,
            nombre: "Sede3",
            direccion: "Dir3"
        }
    },
     {
        id: "4",
        diaSemana: "Jueves",
        horaDesde: "17:00",
        horaHasta: "22:00",
        sede: {
            id:13,
            nombre: "Sede3",
            direccion: "Dir3"
        }
    }
]

export function getDisponibilidades() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(DISPONIBILIDADES_MOCK);
    }, 500);
  });
}

export default DISPONIBILIDADES_MOCK;
