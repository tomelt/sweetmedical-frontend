import { Search } from 'lucide-react';
import { ESTADOS_TURNO } from '../../../mockdata/agendaMock';
import './AgendaFiltros.css';

function AgendaFiltros({
  busqueda,
  estadoSeleccionado,
  onCambiarBusqueda,
  onCambiarEstado,
}) {
  return (
    <section className="agenda-filtros" aria-label="Filtros de agenda">
      <section className="agenda-buscador">
        <Search size={18} aria-hidden="true" />

        <input
          type="text"
          value={busqueda}
          onChange={(evento) => onCambiarBusqueda(evento.target.value)}
          placeholder="Buscar por paciente, servicio o sede"
          aria-label="Buscar por paciente, servicio o sede"
        />
      </section>

      <select
        className="agenda-select-estado"
        value={estadoSeleccionado}
        onChange={(evento) => onCambiarEstado(evento.target.value)}
        aria-label="Filtrar turnos por estado"
      >
        <option value="sin filtros">Todos los estados</option>
        <option value={ESTADOS_TURNO.DISPONIBLE}>Disponible</option>
        <option value={ESTADOS_TURNO.RESERVADO}>Reservado</option>
        <option value={ESTADOS_TURNO.CONFIRMADO}>Confirmado</option>
        <option value={ESTADOS_TURNO.REALIZADO}>Realizado</option>
        <option value={ESTADOS_TURNO.CANCELADO}>Cancelado</option>
      </select>
    </section>
  );
}

export default AgendaFiltros;