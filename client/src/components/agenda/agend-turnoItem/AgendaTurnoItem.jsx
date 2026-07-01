import { ESTADOS_TURNO } from '../../../mockdata/agendaMock';
import './AgendaTurnoItem.css';

function formatearHora(fechaYHora) {
  return new Date(fechaYHora).toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function obtenerTextoEstado(estado) {
  const textos = {
    DISPONIBLE: 'Disponible',
    RESERVADO: 'Reservado',
    CONFIRMADO: 'Confirmado',
    CANCELADO: 'Cancelado',
    REALIZADO: 'Realizado',
  };

  return textos[estado] || estado;
}

function AgendaTurnoItem({ turno,onConfirmarTurno, onMarcarRealizado, onCancelarTurno }) {
  const estaFinalizado =
    turno.estado === ESTADOS_TURNO.REALIZADO ||
    turno.estado === ESTADOS_TURNO.CANCELADO;

  const puedeMarcarRealizado =
    turno.estado === ESTADOS_TURNO.CONFIRMADO;

  const puedeConfirmar =
    turno.estado === ESTADOS_TURNO.RESERVADO;

  const horaInicio = formatearHora(turno.fechaYHora);
  const horaFin = formatearHora(
  new Date(turno.fechaYHora).getTime() + (turno.duracionTurnoEnMins ?? 0) * 60 * 1000
  );

  return (
    <li className="agenda-turno"
      aria-label={`Turno de ${turno.paciente} a las ${horaInicio}`}
    >
      <section className="agenda-horario" aria-label="Horario del turno">
        <strong>{horaInicio}</strong>
        <span>{horaFin}</span>
      </section>

      <section className="agenda-turno-contenido">
        <header className="agenda-turno-cabecera">
          <h3>{turno.paciente}</h3>
          <span className={`agenda-estado agenda-estado-${turno.estado}`} >
            {obtenerTextoEstado(turno.estado)}
          </span>
        </header>

        <p className="agenda-servicio">{turno.servicio}</p>
        <p className="agenda-detalle">
          DNI {turno.documento} · {turno.sede}
        </p>
        <p className="agenda-motivo">Motivo: {turno.motivo}</p>
      </section>

      <section
        className="agenda-acciones"
        aria-label={`Acciones para el turno de ${turno.paciente}`}
      >
      <button
        type="button"
        className="agenda-boton agenda-boton-confirmar"
        onClick={() => onConfirmarTurno(turno.id)}
        disabled={!puedeConfirmar}
        aria-disabled={!puedeConfirmar}
      >
        Confirmar
      </button>

        <button
          type="button"
          className="agenda-boton agenda-boton-realizar"
          onClick={() => onMarcarRealizado(turno.id)}
          disabled={!puedeMarcarRealizado}
          aria-disabled={!puedeMarcarRealizado}
        >
          Realizado
        </button>

        <button
          type="button"
          className="agenda-boton agenda-boton-cancelar"
          onClick={() => onCancelarTurno(turno.id)}
          disabled={estaFinalizado}
          aria-disabled={estaFinalizado}
        >
          Cancelar
        </button>
      </section>
    </li>
  );
}

export default AgendaTurnoItem;