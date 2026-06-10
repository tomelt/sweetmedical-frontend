const ESPECIALIDADES_MEDICO_MOCK = [
    {
        id: "1",
        nombre: "Cardiologia",
    },
    {
        id: "2" ,
        nombre: "General",
    }
]

export function getEspecialidadesMedico() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ESPECIALIDADES_MEDICO_MOCK);
    }, 500);
  });
}

export default ESPECIALIDADES_MEDICO_MOCK;