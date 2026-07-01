import { Calendar, CheckCircle, Clock } from 'lucide-react';
import './AgendaResumen.css';

function AgendaResumen({ total, confirmados, reservados }) {
  return (
    <section className="agenda-resumen" aria-label="Resumen de agenda">
      <article className="agenda-resumen-card" aria-label={`Total de turnos: ${total}`}>
        <Calendar size={22} aria-hidden="true" />
        <div>
          <strong>{total}</strong>
          <span>Turnos totales</span>
        </div>
      </article>

      <article className="agenda-resumen-card" aria-label={`Turnos confirmados: ${confirmados}`}>
        <CheckCircle size={22} aria-hidden="true" />
        <div>
          <strong>{confirmados}</strong>
          <span>Confirmados</span>
        </div>
      </article>

      <article className="agenda-resumen-card" aria-label={`Turnos reservados: ${reservados}`}>
        <Clock size={22} aria-hidden="true" />
        <div>
          <strong>{reservados}</strong>
          <span>Reservados</span>
        </div>
      </article>
    </section>
  );
}

export default AgendaResumen;