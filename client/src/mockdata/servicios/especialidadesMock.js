const ESPECIALIDADES_MOCK = [
    {
        id: "1",
        nombre: "Cardiologia",
        practicas: [
            { id: "1" },
            {id: "11"}
        ]
    },
    {
        id: "2" ,
        nombre: "General",
        practicas: [
            { id: "2" },
            {id: "3"}
        ]
    }
]

export function getEspecialidades() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ESPECIALIDADES_MOCK);
    }, 500);
  });
}

export default ESPECIALIDADES_MOCK;