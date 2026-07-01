import AgendaTurnoItem from '../agend-turnoItem/AgendaTurnoItem';
import './AgendaDia.css';

function AgendaDia({ fechaFormateada, turnos, onConfirmarTurno, onMarcarRealizado, onCancelarTurno, onCancelacionBloqueada }) {
  return (
    <article className="agenda-dia" aria-label={`Agenda del ${fechaFormateada}`}>
      <h2>{fechaFormateada}</h2>

      <ul className="agenda-turnos" aria-label={`Turnos del ${fechaFormateada}`}>
        {turnos.map((turno) => (
          <AgendaTurnoItem
            key={turno.id}
            turno={turno}
            onConfirmarTurno={onConfirmarTurno}
            onMarcarRealizado={onMarcarRealizado}
            onCancelarTurno={onCancelarTurno}
            onCancelacionBloqueada={onCancelacionBloqueada}
          />
        ))}
      </ul>
    </article>
  );
}

export default AgendaDia;