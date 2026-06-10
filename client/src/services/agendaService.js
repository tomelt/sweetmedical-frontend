import { agendaMock, ESTADOS_TURNO } from '../mockdata/agendaMock';

export function obtenerAgendaMedico() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(agendaMock);
    }, 700);
  });
}

export function marcarTurnoRealizado(idTurno) {
  return Promise.resolve({
    id: idTurno,
    estado: ESTADOS_TURNO.REALIZADO,
  });
}

export function cancelarTurnoAgenda(idTurno) {
  return Promise.resolve({
    id: idTurno,
    estado: ESTADOS_TURNO.CANCELADO,
  });
}