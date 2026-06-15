const PRACTICAS_MOCK = [
    {
        id: "1",
        nombre: "Electrocardiograma",
        duracionTurnoEnMins: 30,
        costo: 3000,
        codigo: 755890
    },
    {
        id: "2",
        nombre: "Sacar Sangre",
        duracionTurnoEnMins: 10,
        costo: 1000,
        codigo: 546708
    },
    {
        id: "3",
        nombre: "Guardia",
        duracionTurnoEnMins: 20,
        costo: 4000,
        codigo: 546708
    }
]

export function getPracticas() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(PRACTICAS_MOCK);
    }, 2000);
  });
}

export default PRACTICAS_MOCK;
